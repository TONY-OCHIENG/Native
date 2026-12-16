import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

type AuthContextType = {
  user: Models.User<Models.Preferences> | null;
  isLoading: boolean;
  signup: (
    email: string,
    password: string,
  ) => Promise<string | null | undefined>;
  signin: (
    email: string,
    password: string,
  ) => Promise<string | null | undefined>;
  signout: () => Promise<string | null>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
 const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
 const [isLoading, setIsLoading] = useState<boolean>(true);
  useEffect(() => {
    getuser()
  },[])
  const getuser = async () => {
    try {
        const session = await account.get()
        setUser(session)
    } catch (error) {
        setUser(null)
    } finally{
        setIsLoading(false)
    }
  }
  const signup = async (email: string, password: string) => {
    try {
      await account.create(ID.unique(), email, password);
      await signin(email, password);
      return null;
    } catch (error) {
      if (error instanceof Error) return error.message;
    }
  };

  const signin = async (email: string, password: string) => {
    try {
      await account.createEmailPasswordSession(email, password);
      return null;
    } catch (error) {
      if (error instanceof Error) return error.message;
    }
  };

    const signout = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : "Something went wrong";
    }
  };

  return (
    <AuthContext.Provider value={{user,isLoading, signin, signup,signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("userAuth must be inside of the AuthProvider");
  }

  return context;
}
