import { createContext, useContext, useMemo, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

const AlertContext = createContext(null);

export const AlertProvider = ({ children }) => {
  const [alertState, setAlertState] = useState({
    open: false,
    severity: "info",
    message: "",
  });

  const showAlert = (message, severity = "info") => {
    setAlertState({
      open: true,
      message,
      severity,
    });
  };

  const hideAlert = () => {
    setAlertState((previous) => ({ ...previous, open: false }));
  };

  const value = useMemo(
    () => ({
      showAlert,
      hideAlert,
    }),
    []
  );

  return (
    <AlertContext.Provider value={value}>
      {children}
      <Snackbar
        open={alertState.open}
        autoHideDuration={3500}
        onClose={hideAlert}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={hideAlert}
          severity={alertState.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {alertState.message}
        </Alert>
      </Snackbar>
    </AlertContext.Provider>
  );
};

export const useAlert = () => useContext(AlertContext);
