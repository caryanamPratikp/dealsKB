// Mock API request simulator with optional network latency
export const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const mockFetch = async (apiCall, latency = 400) => {
  await delay(latency);
  try {
    const result = apiCall();
    return result;
  } catch (error) {
    throw new Error(error.message || 'API Request failed');
  }
};
