
import {
  QrCode,
  Sun,
  Moon,
  Menu
} from "lucide-react";

import "./Navbar.css";

function Navbar({ theme, setTheme, setSidebarOpen }) {

  const changeTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (

    <nav className="navbar">

      {/* Mobile Toggle Button */}

      <button
        className="menu-toggle"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={25} />
      </button>

      <div className="navbar-brand">

        <div className="navbar-logo">
          <QrCode size={27} />
        </div>

        <div className="brand-info">
          <h2>QR Studio Pro</h2>
          <span>Your QR Design Studio</span>
        </div>

      </div>

      <div className="navbar-actions">

        <button
          className="navbar-icon-btn theme-toggle"
          onClick={changeTheme}
          title="Change Theme"
        >

          {theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}

          <span>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </span>

        </button>

      </div>

    </nav>

  );
}

export default Navbar;
