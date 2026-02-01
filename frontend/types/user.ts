export type UserRole = "admin" | "archivist";

export interface User {
  id: string;
  email: string;
  role: UserRole;
}
