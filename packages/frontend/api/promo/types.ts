interface ReferralPromoDataApiResponse {
  userId: string;
  multiplier: number;
}

export interface PromoApiResponse {
  _id: string;
  type: string;
  title: string;
  description: string;
  validUntill: string;
  isActive: boolean;
  data: ReferralPromoDataApiResponse;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
