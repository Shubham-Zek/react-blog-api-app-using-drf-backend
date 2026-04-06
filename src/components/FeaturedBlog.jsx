import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const FeaturedBlog = () => {
  const { blogs } = useContext(AuthContext);
  const [featuredBlog, setFeaturedBlog] = useState("");

  useEffect(() => {
    setFeaturedBlog(blogs[1]);
  }, [blogs]);

  return (
    <>
      {featuredBlog ? (
        <div className="container-fluid p-0">
          <div className="d-flex flex-column align-items-center bg-primary">
            <div className="container-fluid py-5">
              <div className="row justify-content-center">
                <h4 className="col-11 fs-5 fw-semibold mb-4 text-white">Featured Blog</h4>
                <div className="col-11 d-flex flex-wrap-reverse align-items-center py-5">
                  <div className="col-12 col-lg-7 d-flex flex-column pe-lg-5 pt-3 text-white">
                    <h2 className="mt-4 display-3 fw-bold text-capitalize">
                      {featuredBlog.title}
                    </h2>
                    <p className="my-4">
                      {featuredBlog.content.substring(0, 200)}...
                    </p>
                    <Link
                      to={`/blog/${featuredBlog.id}`}
                      className="btn btn-light align-self-start px-4 py-2 rounded-3"
                    >
                      Read More
                    </Link>
                  </div>

                  <div className="col-12 col-lg-5 mt-4 mt-lg-0">
                    <img
                      src={featuredBlog.image}
                      className="rounded-4 img-fluid"
                      alt={featuredBlog.title}
                      style={{ objectFit: "scale-down" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>Loading...</>
      )}
    </>
  );
};

export default FeaturedBlog;
