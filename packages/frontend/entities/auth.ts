import { ValueOf } from "next/dist/shared/lib/constants";

import { userRoles } from "@/config/constants";

export interface UserCredentials {
  accessToken: string;
}

export interface User {
  name: string;
  email: string;
}

export type UserRole = ValueOf<typeof userRoles>;

export interface UserMetadata {
  role?: UserRole;
}
