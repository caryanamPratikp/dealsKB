export const successResponse = (data, message = 'Success') => {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
  };
};

export const errorResponse = (message = 'An error occurred', errors = null) => {
  return {
    success: false,
    message,
    errors,
    timestamp: new Date().toISOString()
  };
};
