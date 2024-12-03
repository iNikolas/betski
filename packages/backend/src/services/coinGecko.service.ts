import axios from "axios";

// import { envs } from "../constants";

class CoinGeckoService {
  apiUrl = "https://api.coingecko.com/api/v3";
  headers = {
    accept: "application/json",
    // "x-cg-pro-api-key": envs.COIN_GECKO_API_KEY,
  };

  async getCoinPriceById(id: string, ccy: string) {
    const res = await axios.get(
      `${this.apiUrl}/simple/price?ids=${id}&vs_currencies=${ccy}`,
      {
        headers: this.headers,
      }
    );

    const data = res.data as {
      [key: string]: {
        [key: string]: number;
      };
    };

    return data[id][ccy];
  }
}

export const coinGeckoService = new CoinGeckoService();
