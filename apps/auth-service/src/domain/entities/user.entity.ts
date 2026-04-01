export enum Role {
  LECTURER = "LECTURER",
  STUDENT = "STUDENT",
}

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly password: string,
    public readonly name: string,
    public readonly role: Role,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(row: {
    id: string;
    email: string;
    password: string;
    name: string;
    role: Role;
    createdAt: Date;
    updatedAt: Date;
  }): Omit<User, "password"> {
    const { password, ...user } = new User(
      row.id,
      row.email,
      row.password,
      row.name,
      row.role,
      row.createdAt,
      row.updatedAt,
    );

    return user;
  }
}
