import CryptoJS from "crypto-js";
import { envs } from "../constants";

export function encrypt(text: string) {
  return CryptoJS.AES.encrypt(text, envs.ENCRYPT_SECRET_KEY).toString();
}

export function decrypt(ciphertext: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, envs.ENCRYPT_SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}
