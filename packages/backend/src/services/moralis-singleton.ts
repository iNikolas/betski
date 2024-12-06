import Moralis from "moralis";
import { envs } from "../constants";

export class MoralisSingleton {
  private static instance: MoralisSingleton;

  private constructor() {
    Moralis.start({ apiKey: envs.MORALIS_API_KEY });
  }

  public static getInstance(): MoralisSingleton {
    if (!MoralisSingleton.instance) {
      MoralisSingleton.instance = new MoralisSingleton();
    }
    return MoralisSingleton.instance;
  }
}
