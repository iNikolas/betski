if (process.env.NEXT_PUBLIC_API_URL == null) {
  throw new Error("API URL is required to run the app");
}

export const apiUrl = process.env.NEXT_PUBLIC_API_URL;
