import React from "react";
import { withAuthenticator, ThemeProvider } from "@aws-amplify/ui-react";
import Dashboard from "./pages/Dashboard";
import "./index.css";
import "@aws-amplify/ui-react/styles.css";

const theme = {
  name: "cloud-inv-theme",
  tokens: {
    colors: {
      brand: {
        primary: { 10: "#eef2ff", 80: "#4338ca", 100: "#3730a3" },
      },
    },
  },
};

function App({ signOut, user }) {
  const email = user?.attributes?.email || user?.username || "User";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-wide">
          Cloud Inventory Dashboard
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium bg-indigo-500 px-3 py-1 rounded-full">
            {email}
          </span>
          <button
            onClick={signOut}
            className="bg-white text-indigo-600 px-4 py-1.5 rounded-md hover:bg-indigo-100 transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="p-6 max-w-7xl mx-auto">
        <Dashboard user={user} />
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm py-4 border-t mt-6">
        © {new Date().getFullYear()} Cloud Inventory System
      </footer>
    </div>
  );
}

export default withAuthenticator(
  (props) => (
    <ThemeProvider theme={theme}>
      <App {...props} />
    </ThemeProvider>
  ),
  {
    hideSignUp: false, // shows Create Account tab
  }
);
