export type User = {
  id: string;
  username: string;
  email: string;
};

export type AuthRepsonse = {
  message: string;
  token: string;
  user: User;
};
