import { Request, Response } from "express";
import { coinService } from "../services";

class CoinController {
  async getAllCoins(req: Request, res: Response): Promise<void> {
    const coins = await coinService.getAllCoins();
    res.json(coins);
  }
}

export const coinController = new CoinController();
