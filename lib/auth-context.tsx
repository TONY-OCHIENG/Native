import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

type AuthContextType = {
  user: Models.User<Models.Preferences> | null;
  isLoading: boolean;
  signup: (email: string, password: string) => Promise<string | null>;
  signin: (email: string, password: string) => Promise<string | null>;
  signout: () => Promise<string | null>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getUser = async () => {
    try {
      setUser(await account.get());
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // restore an existing session when the app starts
  useEffect(() => {
    getUser();
  }, []);

  const signin = async (email: string, password: string) => {
    try {
      await account.createEmailPasswordSession(email, password);
      await getUser();
      return null;
    } catch (error) {
      return getMessage(error);
    }
  };

  const signup = async (email: string, password: string) => {
    try {
      await account.create(ID.unique(), email, password);
      return await signin(email, password);
    } catch (error) {
      return getMessage(error);
    }
  };

  const signout = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
      return null;
    } catch (error) {
      return getMessage(error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}