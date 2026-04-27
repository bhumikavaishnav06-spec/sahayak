import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";

function App() {
  // 🔥 USER STATE
  const [user, setUser] = useState(null);

  // 🌐 LANGUAGE STATE
  const [lang, setLang] = useState("en");

  return (
    <BrowserRouter>

      {/* ✅ Show Navbar ONLY after login */}
      {user && (
        <Navbar
          user={user}
          setUser={setUser}
          setLang={setLang}
          lang={lang}
        />
      )}

      <Routes>

        {/* 🔐 LOGIN (default page) */}
        <Route
          path="/"
          element={<Login setUser={setUser} lang={lang} />}
        />

        {/* 🏠 HOME (User + Volunteer) */}
        <Route
          path="/home"
          element={
            user ? (
              <Home user={user} lang={lang} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* 📊 DASHBOARD (all roles) */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} lang={lang} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* 🛠 ADMIN (only admin allowed) */}
        <Route
          path="/admin"
          element={
            user?.role === "Admin" ? (
              <Admin user={user} lang={lang} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* ❌ UNKNOWN ROUTES → LOGIN */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;