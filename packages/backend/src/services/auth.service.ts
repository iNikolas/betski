import { UserModel } from "../models/User";
import jwtService from "../services/jwt.service";
import {
  encrypt,
  generateBitcoinWallet,
  generateEVMWallet,
  generateTronWallet,
  HttpError,
} from "../utils";
import { Chain } from "../constants";
import { StatusCodes } from "http-status-codes";

class AuthService {
  async authUser(address: string, email?: string) {
    try {
      let user = await UserModel.findOne({ address });
      if (!user) {
        if (email) {
          const existsEmail = await UserModel.findOne({ email });
          if (existsEmail) {
            throw new HttpError(
              "Email is already in use",
              StatusCodes.CONFLICT
            );
          }
        }

        const evmWallet = await generateEVMWallet();
        const bitcoinWallet = await generateBitcoinWallet();
        const tronWallet = await generateTronWallet();

        const newUser = new UserModel({
          address,
          email,
          name: "",
          refreshToken: "",
          wallets: {
            EVM: {
              ...evmWallet,
              mnemonic: evmWallet.mnemonic ? encrypt(evmWallet.mnemonic) : null,
              privateKey: encrypt(evmWallet.privateKey),
            },
            [Chain.Bitcoin]: {
              ...bitcoinWallet,
              mnemonic: encrypt(bitcoinWallet.mnemonic),
              privateKey: encrypt(bitcoinWallet.privateKey),
            },
            [Chain.Tron]: {
              ...tronWallet,
              privateKey: encrypt(tronWallet.privateKey),
              address: tronWallet.address.base58,
            },
          },
        });

        await newUser.save();

        user = newUser;
      }

      return user;
    } catch (error) {
      console.error(error);
      throw new Error(`Auth User Error`);
    }
  }
}

export default new AuthService();
