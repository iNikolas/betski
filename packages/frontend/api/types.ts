export interface ApiErrorResponse {
  error: string;
}

export interface PaginatedApiData<T> {
  data: T[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalPages: number;
  totalRecords: number;
  currentPage: number;
}

export interface ApiRecordIdentifier {
  __v: number;
  _id: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LadderboardApiRecord {
  totalSales: number;
  totalTokens: number;
  walletAddress: string;
}
