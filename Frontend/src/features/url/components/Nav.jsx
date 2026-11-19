import React from "react";
import { useAuth } from "../../auth/context/AuthProvider";

const Nav = () => {
  const { logout, loading, error } = useAuth();

  return (
    <header className="flex w-full items-center justify-between rounded border border-blue-500 bg-gray-600 p-5 lg:rounded-2xl lg:p-7">
      <h1 className="text-xl font-bold text-white lg:text-2xl">
        URL<span className="text-blue-300">Shortify</span>
      </h1>
      <button
        type="button"
        onClick={logout}
        disabled={loading}
        className="rounded bg-blue-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 lg:text-base"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
      {error && (
        <p className="text-sm text-red-200" role="alert">
          {error}
        </p>
      )}
    </header>
  );
};

export default Nav;
