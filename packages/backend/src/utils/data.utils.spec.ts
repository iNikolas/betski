import path from "path";

import { parseInvestorCsv } from "./data.utils";

describe("parseInvestorCsv Integration Test", () => {
  const csvPath = path.join(
    __dirname,
    "../..",
    "data/funding_rounds_data_pre_seed.csv"
  );

  it("should parse the CSV file and return the investor data", async () => {
    const result = await parseInvestorCsv(csvPath);

    console.log(result);

    expect(result.slice(0, 3)).toEqual([
      {
        discordAccount: "david85",
        offPlatformCoins: 78000,
        address: "stake1uy2k0vkw4gqys53e7ge9sm638weu7mg67md6z5ggrz4mmggj7zhgj",
        usdAmount: 2340,
        txHash:
          "04f537742d03465cf5945cfcdbf88b04546c183018f6b72edd143a8f6ef95231",
      },
      {
        discordAccount: "cryptogeek32",
        offPlatformCoins: 32500,
        address: "stake1u8kxefjhpl85h5yq2c8hme62gnjhzg5gc9wqe6l5yghgpzsceceyz",
        usdAmount: 975,
        txHash:
          "aa61e47bfbff3e5c2a72be9a7f678e8e5b5acb7891e4b1ff9655b138908a8248",
      },
      {
        discordAccount: "xtracrispy_",
        offPlatformCoins: 65000,
        address:
          "addr1qyjc5dhutu2xxw88kzu4ymdp9w4tslrzpg9yav0ukc94snv9pdydvd5kvgp3hewxhpq0qzqg8fqwqyjky9msp0zu64gqp95mrg",
        usdAmount: 1950,
        txHash:
          "0874a249d40c806c934128a6a0e7be9c070a5b1b59a065f9ee149812725d27b0",
      },
    ]);
  });

  it("should handle invalid file paths gracefully", async () => {
    const invalidPath = "nonexistent-file.csv";
    expect(parseInvestorCsv(invalidPath)).rejects.toThrow();
  });
});
