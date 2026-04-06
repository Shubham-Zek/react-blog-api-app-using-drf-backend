import { useContext, useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { AuthContext } from "../context/AuthContext";
import FeaturedBlog from "../components/FeaturedBlog";

const HomePage = () => {
  const { blogs } = useContext(AuthContext);
  const [publishedBlogs, setPublishedBlogs] = useState([]);

  useEffect(() => {
    const filteredBlogs = blogs.filter((ele) => ele.status === "published");
    filteredBlogs.reverse();
    setPublishedBlogs(filteredBlogs);
  }, [blogs]);

  return (
    <div>
      {publishedBlogs ? (
        <>
          {" "}
          <FeaturedBlog />{" "}
          <h2 className=" fw-bold col-11/12 mx-auto px-5 mt-5 mb-4">
            All Blogs
          </h2>{" "}
        </>
      ) : (
        <h2>No Blogs</h2>
      )}

      <div className="w-100 d-flex justify-content-center">
        <div className="col-11/12 d-md-flex flex-wrap mt-4 justify-content-center">
          {publishedBlogs ? (
            publishedBlogs.map((blog) => {
              return <BlogCard key={blog.id} blog={blog} />;
            })
          ) : (
            <h1>Loading...</h1>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
