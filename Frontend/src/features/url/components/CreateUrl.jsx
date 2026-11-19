import React, { useState } from "react";
import { useUrls } from "../context/useUrls";

const CreateUrl = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { createUrl, error, setError } = useUrls();

  const submitHandler = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await createUrl(originalUrl.trim());
      setOriginalUrl("");
    } catch {
      // The provider exposes request failures to the form.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full max-w-3xl rounded-2xl border border-blue-500 bg-gray-600 p-5 text-center font-mono lg:p-10">
      <h2 className="mb-5 text-2xl text-white lg:text-3xl">Create short URL</h2>
      <form
        className="flex flex-col items-center gap-4 rounded border border-white bg-gray-700 p-5 sm:flex-row"
        onSubmit={submitHandler}
      >
        <label className="sr-only" htmlFor="original-url">
          Original URL
        </label>
        <input
          id="original-url"
          type="url"
          required
          placeholder="https://example.com/your-long-url"
          value={originalUrl}
          onChange={(event) => {
            setOriginalUrl(event.target.value);
            if (error) setError("");
          }}
          className="w-full min-w-0 rounded-lg border-2 border-white bg-gray-800 p-3 text-white placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:text-lg"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-blue-500 px-5 py-3 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Creating..." : "Create"}
        </button>
      </form>
      {error && (
        <p className="mt-4 text-left text-sm text-red-200" role="alert">
          {error}
        </p>
      )}
    </section>
  );
};

export default CreateUrl;
