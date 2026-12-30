export type PaginationParams = {
  page: number;
  limit: number;
  offset: number;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const parsePositiveInteger = (value: unknown): number | null => {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return null;
  }

  if (typeof value === 'string' && !/^\d+$/.test(value)) {
    return null;
  }

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

export const getPaginationParams = (
  pageValue: unknown,
  limitValue: unknown
): PaginationParams | null => {
  const page =
    pageValue === undefined ? DEFAULT_PAGE : parsePositiveInteger(pageValue);
  const limit =
    limitValue === undefined ? DEFAULT_LIMIT : parsePositiveInteger(limitValue);

  if (page === null || limit === null || limit > MAX_LIMIT) {
    return null;
  }

  const offset = (page - 1) * limit;
  if (!Number.isSafeInteger(offset)) {
    return null;
  }

  return { page, limit, offset };
};

export const getPaginationMeta = (
  { page, limit }: PaginationParams,
  totalItems: number
): PaginationMeta => {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1 && totalPages > 0,
  };
};
