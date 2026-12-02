import { Log, Measure, Required } from "./decorators/log.js";
import { User } from "./domain/user.js";
import type { Doctor, Person } from "./domain/types.js";

@Log("User")
class AuditedUser extends User {
  @Required
  override describe(): string {
    return `[audit] ${super.describe()}`;
  }

  @Measure
  syncProfile(): string {
    return `sync ${this.email}`;
  }
}

const people: Person[] = [
  new User(1, "Ana Gómez", "ana@hospital.local", "ADMIN", "hash"),
  new User(2, "Bruno Díaz", "bruno@hospital.local", "DOCTOR", "hash"),
];

const doctor: Doctor = {
  id: 3,
  name: "Carla Ruiz",
  email: "carla@hospital.local",
  role: "DOCTOR",
  specialty: "Cardiología",
};

const metric: readonly [string, number] = ["pacientes", people.length];
const [label, total] = metric;

const audited = new AuditedUser(
  4,
  "Diego Paz",
  "diego@hospital.local",
  "RECEPTIONIST",
  "hash",
);
audited.syncProfile();

console.log(people.map((person) => `${person.id}:${person.name}`).join(" | "));
console.log(
  `${doctor.name} - ${doctor.specialty} - exp: ${doctor.yearsOfExperience ?? "sin dato"}`,
);
console.log(`${label}: ${total}`);
console.log(audited.describe(), "|", audited.roleLabel, "|", audited.canManageUsers);