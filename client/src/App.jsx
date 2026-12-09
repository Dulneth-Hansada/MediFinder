import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      {/* Only the auth screens exist so far; everything else lands on log in. */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
