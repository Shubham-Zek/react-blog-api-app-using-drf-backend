import { Outlet } from "react-router-dom";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div className=" min-h-screen w-full">
      <NavBar />
      <Outlet />
    </div>
  );
}

export default App;
