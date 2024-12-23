import { Response } from "express";
import bcrypt from "bcrypt";
import { Mutex } from "async-mutex";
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
  private refreshMutex = new Mutex();

  async authUser(
    response: Response,
    address: string,
    signature: string,
    email?: string
  ) {
    try {
      jwtService.verify(signature, process.env.OAUTH_PUBLIC_KEY ?? "", {
        issuer: "privy.io",
        audience: process.env.OAUTH_APP_ID,
      });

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

      const tokens = await this.getTokens(user.id, user.address);
      await this.updateRefreshToken(user.id, tokens.refreshToken);
      this.setCookies(response, tokens.refreshToken);

      return { tokens };
    } catch (error) {
      console.error(error);
      throw new Error(`Auth User Error`);
    }
  }

  async refreshTokens(userId: string, key: string, response: Response) {
    const release = await this.refreshMutex.acquire();
    try {
      const user = await UserModel.findById(userId);
      if (!user || !user.refreshToken) {
        throw new Error("Access denied");
      }

      const isMatch = await bcrypt.compare(key, user.refreshToken);
      if (!isMatch) {
        throw new Error("Invalid refresh token");
      }

      const tokens = await this.getTokens(user.id, user.address);

      await this.updateRefreshToken(user.id, tokens.refreshToken);
      this.setCookies(response, tokens.refreshToken);
      return tokens;
    } catch (error) {
      throw error;
    } finally {
      release();
    }
  }

  async logout(userId: string) {
    try {
      await UserModel.findByIdAndUpdate(userId, { refreshToken: "" });
    } catch (error) {
      throw new Error(`Logout Error`);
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

  private async updateRefreshToken(userId: string, refreshTokenKey: string) {
    try {
      const hash = await bcrypt.hash(refreshTokenKey, 10);
      await UserModel.findByIdAndUpdate(userId, {
        refreshToken: hash,
      });
    } catch (error) {
      throw new Error(`Update Refresh Token Error`);
    }
  }

  private setCookies(response: Response, refreshToken: string) {
    try {
      response.cookie("refreshToken", refreshToken, {
        expires: new Date(Date.now() + 60 * 60 * 24 * 7 * 1000),
        httpOnly: true,
        sameSite: "none",
        secure: true,
      });
    } catch (error) {
      throw new Error(`Set Cookies Error`);
    }
  }
}

export default new AuthService();
