import React from "react";
import Url from "./Url";
import { useUrls } from "../context/useUrls";

const AllUrls = ({ onShowDetails }) => {
  const { urls, loading, error, removeUrl } = useUrls();

  const deleteUrl = async (shortCode) => {
    if (!window.confirm("Delete this short URL?")) return;

    try {
      await removeUrl(shortCode);
    } catch {
      // The provider exposes request failures in the URL list.
    }
  };

  return (
    <section className="w-full max-w-5xl rounded-2xl border border-blue-500 bg-gray-600 p-5 lg:p-10">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-2xl text-white">Your URLs</h3>
        <span className="text-sm text-gray-200">{urls.length} total</span>
      </div>
      {error && (
        <p className="mb-4 text-sm text-red-200" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p className="text-gray-200" role="status">Loading your URLs...</p>
      ) : urls.length === 0 ? (
        <p className="rounded bg-gray-700 p-5 text-gray-200">
          No short URLs yet. Create one above to get started.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {urls.map((url) => (
            <Url
              key={url._id}
              url={url}
              onShowDetails={onShowDetails}
              onDelete={deleteUrl}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default AllUrls;
