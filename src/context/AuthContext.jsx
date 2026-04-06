import { createContext, useEffect, useState } from "react";
import { axiosInstance } from "../routes/axios";

export const AuthContext = createContext();

const AuthContextProvider = (props) => {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toReRenderToggle, setToReRenderToggle] = useState(false);
  
  const [blogs, setBlogs] = useState([]);

  const getAllBlogs = async () => {
    const { data } = await axiosInstance.get("/blogs/");
    console.log(data);
    setBlogs(data);
  };

  const handleReRender = () => {
    setToReRenderToggle(!toReRenderToggle);
  };

  useEffect(() => {
    getAllBlogs();
    if (!loggedInUser) {
      if (sessionStorage.getItem("token")) {
        const token = sessionStorage.getItem("token");
        const userId = sessionStorage.getItem("userId");
        const username = sessionStorage.getItem("username");
        setLoggedInUser({
          token: token,
          username: username,
          userId: userId,
        });
      }
    }
    setLoading(false);
  },[]);

  return (
    <AuthContext.Provider
      value={{ loggedInUser, setLoggedInUser, loading, getAllBlogs, blogs }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
