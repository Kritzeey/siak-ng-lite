export type Role = "LECTURER" | "STUDENT";

export interface TokenPayload {
  sub: string;
  email: string;
  role: Role;
}

export interface ITokenGenerator {
  verifyToken(token: string): TokenPayload;
}
