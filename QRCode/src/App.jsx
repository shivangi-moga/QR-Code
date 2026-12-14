
  import { useState } from "react";
  import { Routes, Route } from "react-router-dom";

  import Siderbar from "./Component/Siderbar";
  import Navbar from "./Component/Navbar";

  import DashboardHome from "./Pages/DashboardHome";
  import CreateQR from "./Pages/CreateQR";

  import Template from "./Pages/Template";

  import "./App.css";

  function App() {

    const [theme, setTheme] = useState("dark");

    return (

      <div className={`app-container ${theme}`}>

        {/* Sidebar */}

        <Siderbar theme={theme} />

        {/* Main Content */}

        <div className="main-content">

          {/* Navbar */}

          <Navbar
            theme={theme}
            setTheme={setTheme}
          />

          {/* Pages */}

          <div className="page-content">

            <Routes>

              {/* Dashboard Page */}

              <Route
                path="/"
                element={<DashboardHome />}
              />

              {/* Create QR Page */}

              <Route
                path="/create"
                element={<CreateQR />}
              />

              <Route 
              path="/templates" 
              element={<Template />}
               />

            </Routes>

          </div>

        </div>

      </div>

    );

  }

  export default App;
