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

        const tokens = await this.getTokens(newUser.id, address);
        newUser.refreshToken = tokens.refreshToken;
        await newUser.save();

        user = newUser;
      }

      return user;
    } catch (error) {
      console.error(error);
      throw new Error(`Auth User Error`);
    }
  }

  private async getTokens(userId: string, address: string) {
    try {
      const accessToken = jwtService.sign(
        { id: userId, address },
        process.env.AT_SECRET as string,
        { expiresIn: "15m" }
      );

      const refreshToken = jwtService.sign(
        { id: userId, address },
        process.env.RT_SECRET as string,
        { expiresIn: "7d" }
      );

      return { accessToken, refreshToken };
    } catch (error) {
      throw new Error(`Token Generation Error`);
    }
  }
}

export default new AuthService();
