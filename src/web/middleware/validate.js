// Simple validation middleware factory
export function requireFields(fields) {
  return function (req, res, next) {
    const missing = fields.filter((f) => req.body == null || req.body[f] == null);
    if (missing.length) {
      const err = new Error(`Missing required fields: ${missing.join(', ')}`);
      err.code = 'VALIDATION_ERROR';
      err.statusCode = 400;
      return next(err);
    }
    next();
  };
}

// Pagination parser (page, pageSize) with defaults
export function parsePagination(req, _res, next) {
  const page = Number.parseInt(req.query.page ?? '1', 10);
  const pageSize = Number.parseInt(req.query.pageSize ?? '50', 10);
  req.pagination = {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize: Number.isFinite(pageSize) && pageSize > 0 && pageSize <= 200 ? pageSize : 50,
  };
  next();
}
