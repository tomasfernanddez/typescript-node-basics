import type { Person, Role, RolePermissions } from "./types.js";

const PERMISSIONS: RolePermissions = {
  ADMIN: ["patients:read", "patients:write", "users:manage"],
  DOCTOR: ["patients:read", "patients:write"],
  RECEPTIONIST: ["patients:read"],
};

export class User implements Person {
  readonly id: number;
  name: string;
  email: string;
  private role: Role;
  #passwordHash: string;
  static readonly MIN_PASSWORD_LENGTH = 8;

  constructor(
    id: number,
    name: string,
    email: string,
    role: Role,
    passwordHash: string,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.#passwordHash = passwordHash;
  }

  get roleLabel(): string {
    return this.role === "ADMIN"
      ? "Administrador"
      : this.role === "DOCTOR"
        ? "Médico"
        : "Recepcionista";
  }

  get canManageUsers(): boolean {
    return PERMISSIONS[this.role].includes("users:manage");
  }

  set emailAddress(value: string) {
    if (!value.includes("@")) {
      throw new Error(`Email inválido: ${value}`);
    }
    this.email = value;
  }

  hasPermission(permission: string): boolean {
    return PERMISSIONS[this.role].includes(permission);
  }

  checkPassword(candidate: string): boolean {
    return (
      candidate.length >= User.MIN_PASSWORD_LENGTH && this.#passwordHash !== ""
    );
  }

  describe(): string {
    return `${this.name} (${this.roleLabel})`;
  }
}