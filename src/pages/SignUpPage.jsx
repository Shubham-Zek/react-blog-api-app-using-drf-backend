import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { axiosInstance } from "../routes/axios";
import passwordHidden from "../assets/password-hidden.png";
import passwordShown from "../assets/password-shown.png";

const SignUpPage = () => {
  const [signupError, setSignupError] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [signupUser, setSignupUser] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupUser({ ...signupUser, [name]: value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(signupUser);
    if (signupUser.password !== signupUser.confirmPassword) {
      setSignupError({ Password: ["Passwords do not match"] });
      setLoading(false);

      return;
    }
    const { data } = await axiosInstance.post("/signup/", signupUser);
    console.log(data);
    if (data.status) {
      setSignupError({});
      navigate("/login");
    } else setSignupError(data.error);
    setLoading(false);
  };

  return (
    <div className="container-fluid d-flex flex-column align-items-center">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-md-5 col-lg-4 col-xl-3 bg-white mt-5 p-4 rounded shadow">
          <form
            onSubmit={handleSubmit}
            autoComplete="off"
            className="d-flex flex-column align-items-center gap-4"
          >
            <h1 className="display-6 fw-semibold">Signup</h1>

            <div className="w-100 d-flex">
              <Button
                className="w-50"
                sx={{
                  backgroundImage: "linear-gradient(to left, #0061ff, #60efff)",
                  color: "white",
                  fontWeight: "bold",
                  padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
                  borderRadius: "8px 0 0 8px",
                }}
                variant="contained"
              >
                Signup
              </Button>
              <Button
                component={Link}
                to="/login"
                className="w-50"
                sx={{
                  backgroundColor: "white",
                  color: "black",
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
              required
              autoFocus
              className="w-100"
              label="Username"
              variant="outlined"
              name="username"
              value={signupUser.username}
              onChange={handleChange}
            />

            <TextField
              required
              className="w-100"
              label="Email"
              variant="outlined"
              name="email"
              value={signupUser.email}
              onChange={handleChange}
            />

            <TextField
              required
              className="w-100"
              label="Password"
              variant="outlined"
              name="password"
              value={signupUser.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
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
            <TextField
              required
              className="w-100"
              label="Confirm Password"
              variant="outlined"
              name="confirmPassword"
              value={signupUser.confirmPassword}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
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

            {Object.keys(signupError).length > 0 && (
              <Alert className="error-summary" severity="error">
                <ul>
                  {Object.entries(signupError).map(([field, messages]) => (
                    <li key={field}>
                      <strong>{field}:</strong> {messages.join(", ")}
                    </li>
                  ))}
                </ul>
              </Alert>
            )}

            <Button
              className="w-100"
              sx={{
                backgroundImage: "linear-gradient(to left, #0061ff, #60efff)",
                color: "white",
                fontWeight: "bold",
                padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
                borderRadius: "4px",
              }}
              variant="contained"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing up..." : "Singup"}
            </Button>

            <p className="mb-0 text-center">
              Already a member?{" "}
              <Link to="/login" className="text-primary text-decoration-none">
                Login Here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
