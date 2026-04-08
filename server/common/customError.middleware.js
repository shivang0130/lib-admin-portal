// server/common/customError.middleware.js

export default class CustomError extends Error {
  constructor(message = "Error", status = 400) {
    super(message);
    this.status = status;
  }
}

// central express error handler (also export for server)
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack || err);
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
};
