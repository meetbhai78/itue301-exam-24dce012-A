const errorHandler = (err, req, res, next) => {
  // Mongoose ValidationError -> 400 with list of messages
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: errors.join('; '),
      errors,
    });
  }

  // MongoDB Duplicate Key (code 11000) -> 409
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${field}: already exists`,
    });
  }

  // Mongoose Invalid ObjectId (CastError) -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path || 'ID'} format`,
    });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 ? 'Internal server error' : err.message || 'Request failed';

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
