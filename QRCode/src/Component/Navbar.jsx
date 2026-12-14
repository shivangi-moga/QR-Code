
import {
  QrCode,
  Sun,
  Moon,
  Bell,
  UserRound
} from "lucide-react";

import "./Navbar.css";

function Navbar({ theme, setTheme }) {

  const changeTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (

    <nav className="navbar">

      {/* Logo and Brand */}

      <div className="navbar-brand">

        <div className="navbar-logo">
          <QrCode size={27} />
        </div>

        <div className="brand-info">
          <h2>QR Studio Pro</h2>
          <span>Your QR Design Studio</span>
        </div>

      </div>


      {/* Navbar Right Side */}

      <div className="navbar-actions">

        {/* Theme Button */}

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


        {/* Notification */}

        <button
          className="navbar-icon-btn notification-btn"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>


        {/* User Profile */}

        <div className="navbar-profile">

          <div className="profile-avatar">
            <UserRound size={21} />
          </div>

          <div className="profile-info">
            <h4>My Account</h4>
            <span>QR Studio User</span>
          </div>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;
