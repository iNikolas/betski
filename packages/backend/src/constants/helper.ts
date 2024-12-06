import dotenv from "dotenv";

dotenv.config();

export const getEnvVariable = (env: string): string => {
  const value = process.env[env];
  if (!value) {
    throw new Error(
      `${env} not found in the environment! Make sure you have set the ${env} variable.`
    );
  }

  return value;
};
