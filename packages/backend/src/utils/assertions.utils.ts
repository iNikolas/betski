export function assertIsReferralPromoData(
  data: Record<string, unknown>
): asserts data is { address: string; multiplier: number; promocode: string } {
  if (
    typeof data.address !== "string" ||
    typeof data.multiplier !== "number" ||
    typeof data.promocode !== "string"
  ) {
    throw new Error(
      "Address and Promocode must be a string and multiplier must be a number"
    );
  }
}
