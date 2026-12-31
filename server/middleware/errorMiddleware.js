
/**
 * Global Error Handling Middleware
 * Handles application and API errors.
 */

export const errorHandler = (err, req, res, next) => {
  // Log error details in development
  if (process.env.NODE_ENV !== "production") {
    console.error("====================================");
    console.error("VOCALIFY API ERROR");
    console.error("====================================");
    console.error("Message:", err.message);
    console.error("Path:", req.originalUrl);
    console.error("Method:", req.method);
    console.error("====================================");
  }

  // Use provided status code or default to 500
  const statusCode = err.statusCode || err.status || 500;

  // Prepare response
  const response = {
    success: false,
    message:
      statusCode >= 500
        ? "Internal server error. Please try again later."
        : err.message || "Request failed.",
  };

  // Include validation details when available
  if (err.details) {
    response.details = err.details;
  }

  // Include stack trace only during development
  if (process.env.NODE_ENV !== "production") {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
