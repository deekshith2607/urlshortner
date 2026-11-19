import api from "../../../api/api";

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "URL request failed";

export const createShortUrl = async (originalUrl) => {
  try {
    const response = await api.post("/url/shortenn", { originalUrl });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const getAllUrls = async () => {
  try {
    const response = await api.get("/url/getAllUrl");
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const getUrlDetails = async (shortCode) => {
  try {
    const response = await api.get(`/url/analytics/${shortCode}`);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const deleteShortUrl = async (shortCode) => {
  try {
    const response = await api.delete(`/url/${shortCode}`);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const getShortUrl = (shortCode) =>
  `${api.defaults.baseURL.replace(/\/$/, "")}/url/${shortCode}`;
