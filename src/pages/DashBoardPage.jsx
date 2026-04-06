import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import DashBlogCard from "../components/DashBlogCard";

const DashBoardPage = () => {
  const { loggedInUser, loading, blogs } = useContext(AuthContext);
  const [userBlogs, setUserBlogs] = useState([]);
  // const [username, setUsername] = useState("");

  useEffect(() => {
    if (!loggedInUser) return;

    const filteredBlogs = blogs.filter(
      (ele) => ele.author.id == loggedInUser.userId,
    );
    setUserBlogs(filteredBlogs);
  }, [loggedInUser, loading, blogs]);

  return (
    <div className="w-100 d-flex flex-column align-items-center">
      <h1 className="text-center fw-bold ">
        <span className="text-capitalize">{loggedInUser?.username}</span>
        's blogs
      </h1>
      <Link
        to={"/blog/create"}
        className="btn btn-primary px-4 py-2 m-3"
      >
        Create Blog
      </Link>

      <div className="col-md-11 d-md-flex flex-wrap mt-4 justify-content-center">
        {userBlogs ? (
          userBlogs.map((blog) => {
            return <DashBlogCard key={blog.id} blog={blog} />;
          })
        ) : (
          <h1>Loading...</h1>
        )}
      </div>
    </div>
  );
};

export default DashBoardPage;
