const createEnvelope = (success, data = null, error = null) => ({
  success,
  data,
  error,
});

export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res
      .status(400)
      .json(createEnvelope(false, null, "Invalid JSON payload"));
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal server error";

  res.status(statusCode).json(createEnvelope(false, null, message));
};

export const notFoundHandler = (req, res) => {
  res
    .status(404)
    .json(
      createEnvelope(false, null, `Route ${req.method} ${req.path} not found`),
    );
};
