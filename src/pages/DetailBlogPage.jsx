import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const DetailBlogPage = () => {
  const { id } = useParams();
  const { blogs } = useContext(AuthContext);
  const [detailBlog, setDetailBlog] = useState("");

  let displayDate = "";
  if (detailBlog) {
    const dateStr = detailBlog.date;
    if (dateStr !== null) {
      displayDate = new Date(dateStr).toString().slice(4, 21);
    }
  }

  useEffect(() => {
    const blog = blogs.find((blog) => blog.id == id);
    setDetailBlog(blog);
    console.log(detailBlog);
  }, [blogs, detailBlog]);

  return (
    <div className="container-fluid d-flex flex-column align-items-center justify-content-center mt-4">
      {detailBlog ? (
        <>
          <div className="col-11 col-lg-8 mt-4">
            <h6 className="fw-semibold text-uppercase">
              {detailBlog.category} &nbsp; &ensp;
              <span className="text-secondary opacity-75">{displayDate}</span>
            </h6>
            <h1 className="mt-4 text-start display-5 fw-bold text-capitalize">
              {detailBlog.title}
            </h1>
          </div>

          <div className="col-12 col-lg-10 mt-4">
            <img
              src={detailBlog.image}
              alt={detailBlog.title}
              className="w-100 rounded-4 mt-4 img-fluid"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-11 col-lg-8 mt-5 mb-5">
            <div
              className="lh-lg"
              dangerouslySetInnerHTML={{ __html: detailBlog.content }}
            ></div>
          </div>
        </>
      ) : (
        <h1 className="mt-5">Loading</h1>
      )}
    </div>
  );
};

export default DetailBlogPage;
