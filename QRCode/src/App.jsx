
import Siderbar from "./Component/Siderbar";

import "./App.css";

function App() {

  const theame = "dark";

  return (
    <div className={`app-container ${theame}`}>

      <Siderbar theame={theame} />

    </div>
  );
}

export default App;
