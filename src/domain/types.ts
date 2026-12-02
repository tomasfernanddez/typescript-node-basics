export type Role = "ADMIN" | "DOCTOR" | "RECEPTIONIST";

export interface Person {
  readonly id: number;
  name: string;
  email: string;
}

export interface Doctor extends Person {
  role: "DOCTOR";
  specialty: string;
  yearsOfExperience?: number;
}

export type RolePermissions = Record<Role, readonly string[]>;