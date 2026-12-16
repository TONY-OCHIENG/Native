import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

type AuthContextType = {
  user: Models.User<Models.Preferences> | null;
  signup: (
    email: string,
    password: string,
  ) => Promise<string | null | undefined>;
  signin: (
    email: string,
    password: string,
  ) => Promise<string | null | undefined>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
 const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
  useEffect(() => {
    getuser()
  },[])
  const getuser = async () => {
    try {
        const session = await account.get()
        setUser(session)
    } catch (error) {
        setUser(null)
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

  return (
    <AuthContext.Provider value={{user, signin, signup }}>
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
