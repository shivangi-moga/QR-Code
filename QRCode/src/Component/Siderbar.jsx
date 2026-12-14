
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  QrCode,
  Palette,
  X
} from "lucide-react";

import "./siderbar.css";

function Siderbar({ theme, sidebarOpen, setSidebarOpen }) {

  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Create QR", path: "/create", icon: QrCode },
    { name: "Templates", path: "/templates", icon: Palette },
  ];

  return (
    <aside className={`sidebar ${theme} ${sidebarOpen ? "show" : ""}`}>

      <div className="sidebar-logo">

        <QrCode size={30} />

        <h2>QR Studio Pro</h2>

        <button
          className="close-sidebar"
          onClick={() => setSidebarOpen(false)}
        >
          <X size={22} />
        </button>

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
              onClick={() => setSidebarOpen(false)}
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

    </aside>
  );
}

export default Siderbar;
