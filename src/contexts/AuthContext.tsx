import { createContext, useContext, useEffect, useState } from 'react';
import { checkAdmin, login as apiLogin, signup as apiSignup, User } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  session: { user: User } | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  isAdmin: false,
  isLoading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedIsAdmin = localStorage.getItem('isAdmin');
    
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAdmin(storedIsAdmin === 'true');
      } catch (e) {
        localStorage.removeItem('user');
        localStorage.removeItem('isAdmin');
      }
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    const result = await apiLogin(email, password);
    setUser(result.user);
    setIsAdmin(result.isAdmin);
    localStorage.setItem('user', JSON.stringify(result.user));
    localStorage.setItem('isAdmin', String(result.isAdmin));
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const result = await apiSignup(email, password, fullName);
    setUser(result.user);
    setIsAdmin(false);
    localStorage.setItem('user', JSON.stringify(result.user));
    localStorage.setItem('isAdmin', 'false');
  };

  const signOut = async () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
  };

  const session = user ? { user } : null;

  return (
    <AuthContext.Provider value={{ user, session, isAdmin, isLoading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
