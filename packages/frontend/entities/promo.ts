export interface Promo {
  id: string;
  name: string;
  description: string;
  validUntill: string;
  type: string;
  code: string;
}

export interface ReferralPromo extends Promo {
  bonusPercentage: number;
  userAddress: string;
}
