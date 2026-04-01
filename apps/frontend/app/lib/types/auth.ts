export enum Role {
  LECTURER = "LECTURER",
  STUDENT = "STUDENT",
}

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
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

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
