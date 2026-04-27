import { useNavigate } from "react-router-dom";
import { translations } from "../utils/lang";
import logo from "../assets/logo.png"; // 🔥 your logo

export default function Navbar({ user, setUser, setLang, lang }) {
  const navigate = useNavigate();
  const t = translations[lang] || translations["en"];

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="navbar">

      {/* LEFT SIDE */}
      <div className="nav-left" onClick={() => navigate("/home")}>
        <img src={logo} alt="logo" className="nav-logo" />
        <h2>Sahayak</h2>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        <span onClick={() => navigate("/dashboard")}>
          Dashboard
        </span>

        {user?.role === "Admin" && (
          <span onClick={() => navigate("/admin")}>
            {t.admin}
          </span>
        )}

        {/* LANGUAGE SWITCH */}
        <div className="lang-switch">
          <button onClick={() => setLang("en")}>EN</button>
          <button onClick={() => setLang("hi")}>हिंदी</button>
        </div>

        {/* LOGOUT */}
        
        <button className="logout-btn" onClick={handleLogout}>
  {t?.logout || "Logout"}
</button>

      </div>
    </div>
  );
}