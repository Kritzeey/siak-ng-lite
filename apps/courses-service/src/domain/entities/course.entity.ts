export class Course {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly code: string,
    public readonly credits: number,
    public readonly capacity: number,
    public readonly createdBy: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(row: {
    id: string;
    name: string;
    code: string;
    credits: number;
    capacity: number;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
  }): Course {
    return new Course(
      row.id,
      row.name,
      row.code,
      row.credits,
      row.capacity,
      row.createdBy,
      row.createdAt,
      row.updatedAt,
    );
  }
}
