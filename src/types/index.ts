export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
}
