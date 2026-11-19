import React, { useState } from "react";
import { getShortUrl } from "../services/UrlService.provider";

const Url = ({ url, onShowDetails, onDelete }) => {
  const [copyMessage, setCopyMessage] = useState("");
  const shortUrl = getShortUrl(url.shortCode);

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopyMessage("Copied");
    } catch {
      setCopyMessage("Unable to copy link");
    }
  };

  return (
    <article className="flex flex-col gap-3 rounded bg-gray-700 p-4 text-white sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <a
          href={shortUrl}
          target="_blank"
          rel="noreferrer"
          className="break-all text-lg text-blue-300 hover:underline"
        >
          {shortUrl}
        </a>
        <p className="mt-1 truncate text-sm text-gray-300" title={url.url}>
          {url.url}
        </p>
        <p className="mt-1 text-xs text-gray-400">
          {url.clickCount} {url.clickCount === 1 ? "click" : "clicks"}
        </p>
        {copyMessage && (
          <p className="mt-1 text-xs text-green-300" role="status">
            {copyMessage}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyUrl}
          className="rounded bg-gray-500 px-3 py-2 text-sm font-semibold hover:bg-gray-400"
        >
          Copy
        </button>
        <button
          type="button"
          onClick={() => onShowDetails(url)}
          className="rounded bg-blue-500 px-3 py-2 text-sm font-semibold hover:bg-blue-700"
        >
          Details
        </button>
        <button
          type="button"
          onClick={() => onDelete(url.shortCode)}
          className="rounded bg-red-700 px-3 py-2 text-sm font-semibold hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default Url;
