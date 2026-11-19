import { useContext } from "react";
import UrlContext from "./UrlContext";

export const useUrls = () => {
  const context = useContext(UrlContext);

  if (!context) {
    throw new Error("useUrls must be used inside UrlProvider");
  }

  return context;
};
