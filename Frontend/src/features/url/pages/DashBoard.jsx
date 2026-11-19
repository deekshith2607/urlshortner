import React, { useState } from "react";
import AllUrls from "../components/AllUrls";
import CreateUrl from "../components/CreateUrl";
import Details from "../components/Details";
import Nav from "../components/Nav";
import UrlProvider from "../context/UrlProvider";

const DashboardContent = () => {
  const [selectedUrl, setSelectedUrl] = useState(null);

  return (
    <main className="min-h-screen w-full bg-gray-800 p-4 font-mono sm:p-8 lg:p-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <Nav />
        <CreateUrl />
        <AllUrls onShowDetails={setSelectedUrl} />
      </div>
      {selectedUrl && (
        <Details url={selectedUrl} onClose={() => setSelectedUrl(null)} />
      )}
    </main>
  );
};

const DashBoard = () => (
  <UrlProvider>
    <DashboardContent />
  </UrlProvider>
);

export default DashBoard;
