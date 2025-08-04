export type UserName = {
  title: string;
  first: string;
  last: string;
};

export type User = {
  name: UserName;
};
export type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
};
