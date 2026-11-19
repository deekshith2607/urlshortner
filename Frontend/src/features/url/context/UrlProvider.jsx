import { useCallback, useEffect, useState } from "react";
import UrlContext from "./UrlContext";
import {
  createShortUrl as createShortUrlRequest,
  deleteShortUrl as deleteShortUrlRequest,
  getAllUrls,
  getUrlDetails,
} from "../services/UrlService.provider";

const UrlProvider = ({ children }) => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshUrls = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getAllUrls();
      setUrls(response.data);
    } catch (requestError) {
      setError(requestError.message || "Unable to load your URLs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUrls();
  }, [refreshUrls]);

  const createUrl = useCallback(async (originalUrl) => {
    setError("");

    try {
      const response = await createShortUrlRequest(originalUrl);
      setUrls((currentUrls) => [
        response.data,
        ...currentUrls.filter((url) => url._id !== response.data._id),
      ]);
      return response.data;
    } catch (requestError) {
      setError(requestError.message || "Unable to create a short URL");
      throw requestError;
    }
  }, []);

  const removeUrl = useCallback(async (shortCode) => {
    setError("");

    try {
      await deleteShortUrlRequest(shortCode);
      setUrls((currentUrls) =>
        currentUrls.filter((url) => url.shortCode !== shortCode),
      );
    } catch (requestError) {
      setError(requestError.message || "Unable to delete this URL");
      throw requestError;
    }
  }, []);

  const loadUrlDetails = useCallback(async (shortCode) => {
    const response = await getUrlDetails(shortCode);
    return response.data;
  }, []);

  return (
    <UrlContext.Provider
      value={{
        urls,
        loading,
        error,
        setError,
        refreshUrls,
        createUrl,
        removeUrl,
        loadUrlDetails,
      }}
    >
      {children}
    </UrlContext.Provider>
  );
};

export default UrlProvider;
