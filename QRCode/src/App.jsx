
import Siderbar from "./Component/Siderbar";

import "./App.css";

function App() {

  const theme = "dark";

  return (
    <div className={`app-container ${theme}`}>

      <Siderbar theme={theme} />

    </div>
  );
}

export default App;
