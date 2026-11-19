import React, { useEffect, useState } from "react";
import { getShortUrl } from "../services/UrlService.provider";
import { useUrls } from "../context/useUrls";

const Details = ({ url, onClose }) => {
  const { loadUrlDetails } = useUrls();
  const [details, setDetails] = useState(url);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setDetails(url);
    setLoading(true);
    setError("");

    loadUrlDetails(url.shortCode)
      .then((result) => {
        if (active) setDetails(result);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load details");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadUrlDetails, url, url.shortCode]);

  const shortUrl = getShortUrl(details.shortCode);

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="url-details-title"
        className="w-full max-w-2xl rounded-2xl border border-blue-500 bg-gray-700 p-6 text-white shadow-xl lg:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="url-details-title" className="mb-6 text-2xl font-bold">
          URL details
        </h3>
        {loading ? (
          <p role="status">Loading details...</p>
        ) : error ? (
          <p className="text-red-200" role="alert">{error}</p>
        ) : (
          <dl className="flex flex-col gap-4 wrap-break-words">
            <div>
              <dt className="font-semibold text-gray-300">Original URL</dt>
              <dd>
                <a
                  href={details.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-300 hover:underline"
                >
                  {details.url}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-300">Short URL</dt>
              <dd>
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-300 hover:underline"
                >
                  {shortUrl}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-300">Clicks</dt>
              <dd>{details.clickCount ?? 0}</dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-300">Created</dt>
              <dd>
                {details.createdAt
                  ? new Date(details.createdAt).toLocaleString()
                  : "Unknown"}
              </dd>
            </div>
          </dl>
        )}
        <button
          type="button"
          onClick={onClose}
          className="mt-8 rounded bg-blue-500 px-5 py-2 font-bold hover:bg-blue-700"
        >
          Close
        </button>
      </section>
    </div>
  );
};

export default Details;
