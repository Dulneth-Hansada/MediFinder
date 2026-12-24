import { useEffect, useState } from "react";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function getCurrentAuthRoute() {
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);

  if (
    hash === "#register-pharmacy" ||
    (path === "/register" && params.get("role") === "pharmacy")
  ) {
    return { view: "register", role: "pharmacy_user" };
  }

  if (hash === "#register" || path === "/register") {
    return { view: "register", role: "customer" };
  }

  return { view: "login", role: "customer" };
}

export default function App() {
  const [route, setRoute] = useState(() => ({
    ...getCurrentAuthRoute(),
    animateImageFromLeft: false,
  }));

  useEffect(() => {
    const syncRoute = () => {
      const next = getCurrentAuthRoute();
      setRoute((prev) => ({
        ...next,
        animateImageFromLeft: prev.view === "login" && next.view === "register",
      }));
    };
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  if (route.view === "register") {
    return (
      <Register
        key={route.role}
        initialRole={route.role}
        animateImageFromLeft={route.animateImageFromLeft}
      />
    );
  }

  return <Login />;
}
