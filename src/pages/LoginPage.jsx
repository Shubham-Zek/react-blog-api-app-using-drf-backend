import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { axiosInstance } from "../routes/axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IconButton, InputAdornment } from "@mui/material";
import passwordHidden from "../assets/password-hidden.png";
import passwordShown from "../assets/password-shown.png";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const { setLoggedInUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const [loginUser, setLoginUser] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginUser({ ...loginUser, [name]: value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(loginUser);

    const { data } = await axiosInstance.post("/login/", loginUser);
    console.log(data);
    if (data.status) {
      setLoginError(false);
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("userId", data.userPK);
      sessionStorage.setItem("username", data.user);
      setLoggedInUser({
        token: data.token,
        username: data.user,
        userId: data.userPK,
      });
      navigate("/dashboard");
    } else setLoginError(data.error);
    setLoading(false);

    // for (let key in data.error){
    //   console.log(`${key}: ${data.error[key]}`)
    //   data.error[key].forEach(err=>{console.log(err)})
    // }
  };

  return (
    <div className="d-flex flex-column align-items-center">
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="bg-white mt-5 col-12 col-md-6 col-lg-4 col-xl-3 d-flex flex-column align-items-center gap-4 p-4 rounded shadow"
      >
        <h1 className="display-6 fw-semibold">Login</h1>

        <div className="w-100 d-flex">
          <Button
            component={Link}
            to="/signup"
            className="w-50"
            sx={{
              backgroundColor: "white",
              color: "black",
              fontWeight: "bold",
              padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
              borderRadius: "8px 0 0 8px",
            }}
            variant="contained"
          >
            Signup
          </Button>
          <Button
            className="w-50"
            sx={{
              backgroundImage: "linear-gradient(to right, #0061ff, #60efff)",
              color: "white",
              fontWeight: "bold",
              padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
              borderRadius: "0 8px 8px 0",
            }}
            variant="contained"
          >
            Login
          </Button>
        </div>

        <TextField
        autoFocus
          required
          className="w-100"
          label="Username"
          variant="outlined"
          name="username"
          value={loginUser.username}
          onChange={handleChange}
        />

        <TextField
          required
          className="w-100"
          label="Password"
          variant="outlined"
          name="password"
          value={loginUser.password}
          onChange={handleChange}
          type={showPassword ? "text" : "password"}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <img
                    src={showPassword ? passwordShown : passwordHidden}
                    style={{ width: "32px" }}
                    alt="toggle password"
                  />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {loginError && (
          <Alert className="w-100" severity="error">
            {loginError}
          </Alert>
        )}

        <Button
          className="w-100"
          sx={{
            backgroundImage: "linear-gradient(to right, #0061ff, #60efff)",
            color: "white",
            fontWeight: "bold",
            padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
            borderRadius: "4px",
          }}
          variant="contained"
          type="submit"
          disabled={loading}
        >
          {loading?"Logging in...":"Login"}
          
        </Button>

        <p className="mb-0">
          Not a member?{" "}
          <Link to="/signup" className="text-primary text-decoration-none">
            Signup Here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
