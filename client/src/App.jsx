import { useEffect, useState } from "react";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function getCurrentAuthView() {
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash === "#register" || path === "/register") {
    return "register";
  }
  return "login";
}

export default function App() {
  const [view, setView] = useState(getCurrentAuthView);

  useEffect(() => {
    const syncView = () => setView(getCurrentAuthView());
    window.addEventListener("hashchange", syncView);
    window.addEventListener("popstate", syncView);
    return () => {
      window.removeEventListener("hashchange", syncView);
      window.removeEventListener("popstate", syncView);
    };
  }, []);

  return view === "register" ? <Register /> : <Login />;
}
