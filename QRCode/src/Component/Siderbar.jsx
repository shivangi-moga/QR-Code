
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  QrCode,
  FolderOpen,
  Palette,
  Heart,
  LogOut
} from "lucide-react";

import "./siderbar.css";

function Siderbar({ theme }) {

  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Create QR", path: "/create", icon: QrCode },
    { name: "My QR Codes", path: "/my-qrcodes", icon: FolderOpen },
    { name: "Templates", path: "/templates", icon: Palette },
    { name: "Favorites", path: "/favorites", icon: Heart }
  ];

  return (
    <aside className={`sidebar ${theme}`}>

      <div className="sidebar-logo">
        <QrCode size={30} />
        <h2>QR Studio Pro</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="sidebar-link logout">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default Siderbar;
