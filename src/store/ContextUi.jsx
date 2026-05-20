import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext();

export const Context = ({ children }) => {
  const [adminName, setAdminName] = useState(() => {
    return localStorage.getItem("adminName") || "";
  });
  const [tseName, setTseName] = useState(() => {
    return localStorage.getItem("tseName") || "";
  });

  const [docName, setDocName] = useState(() => {
    return localStorage.getItem("docName") || "";
  });

  const [selectedTseId, setSelectedTseId] = useState(() => {
    return localStorage.getItem("selectedTseId") || "";
  });

  useEffect(() => {
    if (adminName) {
      localStorage.setItem("adminName", adminName);
    } else {
      localStorage.removeItem("adminName");
    }
  }, [adminName]);

  useEffect(() => {
    if (tseName) {
      localStorage.setItem("tseName", tseName);
    } else {
      localStorage.removeItem("tseName");
    }
  }, [tseName]);

  useEffect(() => {
    if (docName) {
      localStorage.setItem("docName", docName);
    } else {
      localStorage.removeItem("docName");
    }
  }, [docName]);

  useEffect(() => {
    if (selectedTseId) {
      localStorage.setItem("selectedTseId", selectedTseId);
    } else {
      localStorage.removeItem("selectedTseId");
    }
  }, [selectedTseId]);

  return (
    <StoreContext.Provider
      value={{
        adminName,
        setAdminName,
        tseName,
        setTseName,
        docName,
        setDocName,
        selectedTseId,
        setSelectedTseId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
