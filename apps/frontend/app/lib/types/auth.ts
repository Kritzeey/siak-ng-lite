import { Role } from "@siak/shared-types";

export { Role };

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
};

export type SignUpRequest = {
  email: string;
  password: string;
  name: string;
  role: Role;
};

export type LogInRequest = {
  email: string;
  password: string;
};
