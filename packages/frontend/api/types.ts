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
}
