import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "bootstrap/dist/css/bootstrap.min.css";
import { Context } from "./store/ContextUi";
import ErrorBoundary from "./ErrorBoundary";
import { ErrorFallback } from "./ErrorFallback";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ErrorBoundary fallback={<ErrorFallback />}>
      <Context>
        <BrowserRouter basename='/viva-senior-doctor'>
          <App />
        </BrowserRouter>
      </Context>
    </ErrorBoundary>
  </React.StrictMode>,
);
reportWebVitals();
