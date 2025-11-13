import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@aws-amplify/ui-react/styles.css"; // ✅ Required for beautiful Amplify auth forms
import "./index.css";
import "./utils/amplify-config"; // ✅ This line initializes Amplify config

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

