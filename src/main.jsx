import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import EtudiantsProvider from "./components/context/StudentProvider.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <EtudiantsProvider>
            <App />
        </EtudiantsProvider>
    </BrowserRouter>
);