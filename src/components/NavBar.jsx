import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const NavBar = () => {
  const { loggedInUser, setLoggedInUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    setLoggedInUser("");
    navigate("/login");
  };
  return (
    <nav className="shadow-lg w-100 p-3 px-3 px-md-5 d-flex flex-row align-items-center justify-content-between h-20">
      <Link to={"/"} className="fw-bold p-1 text-decoration-none">
        Blogs 101
      </Link>

      <ul className="d-flex align-items-center gap-md-4 p-md-3 list-unstyled mb-0">
        <Link className="p-1 d-none d-md-block text-decoration-none" to={"/"}>
          Home
        </Link>
        {loggedInUser ? (
          <>
            <Link className="p-1 text-decoration-none" to={"/dashboard"}>
              Dashboard
            </Link>
            <button
              className="btn btn-link p-1 text-decoration-none border-0 align-baseline"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="p-1 text-decoration-none" to={"/signup"}>
              Signup
            </Link>
            <Link className="p-1 text-decoration-none" to={"/login"}>
              Login
            </Link>
          </>
        )}
      </ul>
    </nav>
  );
};

export default NavBar;
