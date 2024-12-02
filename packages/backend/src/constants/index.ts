import { getEnvVariable } from "./helper";

export const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export const envs = {
  ENCRYPT_SECRET_KEY: getEnvVariable("ENCRYPT_SECRET_KEY"),
};
