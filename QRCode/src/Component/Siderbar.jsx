import "./siderbar.css";

import {LayoutDashboard,
        QrCode,
        FolderOpen,
        ChartNoAxesColumn,
        Palette,
        Heart,
        Settings,
        HelpCircle,
        LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Siderbar({ theame }) {

    const menuItems = [

    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Create QR", path: "/create", icon: QrCode },
    { name: "My QR Codes", path: "/my-qrcodes", icon: FolderOpen },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesColumn },
    { name: "Templates", path: "/templates", icon: Palette },
    { name: "Favorites", path: "/favorites", icon: Heart },
    { name: "Settings", path: "/settings", icon: Settings }

    ];

    return(

        <aside className={`sidebar ${theame}`}>

            <div>

                <QrCode size={30}/>

                <h2> QR Studio Pro </h2>
            
            </div>
                    <p className="sidebar headding">MENU</p>
                <nav> 

                    {menuItems.map((item)=> {

                        const Icon = item.icon;
    return(

        <NavLink
            to={item.path}

              key={item.name}

                className={({ isActive })=> 

                  isActive ? "sidebar-link active" : "sidebar-link"        
               }
              >
          <Icon size={20} />

            <div>{item.name}</div>

             </NavLink>
              )
             })}
                </nav>


              <div className="sidebar-bottom">

       <NavLink to="/help" className="sidebar-link">

            <HelpCircle size={20} />
           <span>Help & Support</span>

        </NavLink>

        <button className="sidebar-link logout">

          <LogOut size={20} />
          <span>Logout</span>

        </button>

      </div>

        </aside>

    );
}

export default Siderbar;