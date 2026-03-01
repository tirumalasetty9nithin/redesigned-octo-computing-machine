import { createContext, useContext, useState, useEffect } from "react";

const CertContext = createContext();

export const CertProvider = ({ children }) => {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("certs"));
    if (saved) setCerts(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("certs", JSON.stringify(certs));
  }, [certs]);

  return (
    <CertContext.Provider value={{ certs, setCerts }}>
      {children}
    </CertContext.Provider>
  );
};

export const useCert = () => useContext(CertContext);