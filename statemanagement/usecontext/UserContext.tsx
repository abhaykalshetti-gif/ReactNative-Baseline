 
import React, { createContext, useState, ReactNode } from "react";

type User = {
  name: string;
  email: string;
};

type UserContextType = {
  user: User;
  updateUser: (name: string, email: string) => void;
};

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>({
    name: "Guest",
    email: "guest@example.com",
  });

  const updateUser = (name: string, email: string) => {
    setUser({ name, email });
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};
