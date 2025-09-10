export type PaginationParams = {
  limit: number;
  offset: number;
};

export type FindAllResponseMeta = {
  total: number;
  limit: number;
  skip: number;
};
