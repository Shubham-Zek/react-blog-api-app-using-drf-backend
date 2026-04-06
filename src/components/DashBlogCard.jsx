import { Link } from "react-router-dom";
import deleteBtn from "../assets/delete-button.png";
import { axiosInstance } from "../routes/axios";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import EditModal from "./EditModal";
import publishIcon from "../assets/publishIcon.png";

const DashBlogCard = ({ blog }) => {

  const snippetStyle = {
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    // textOverflow: 'ellipsis',
  };
  
  const { loggedInUser, getAllBlogs } = useContext(AuthContext);

  //   const [toDelete, setToDelete] = useState(false);

  const dateStr = blog.date;
  let displayDate = "";
  if (dateStr !== null) {
    displayDate = new Date(dateStr).toString().slice(4, 21);
  }

  const handleDelete = async (id) => {
    const confirmation = confirm("Are you sure you want to delete this blog?");
    // setToDelete(confirmation);
    if (confirmation) {
      const res = await axiosInstance.delete(`/blogs/${id}/`, {
        headers: { Authorization: `token ${loggedInUser.token}` },
      });
      console.log(res);
      getAllBlogs();
    }
  };

  const handlePublish = async (id) => {
    const formData = new FormData();
    formData.append("status", "published");
    const now = new Date().toISOString();
    formData.append("date", now);
    const res = await axiosInstance.patch(`/blogs/${id}/`, formData, {
      headers: { Authorization: `token ${loggedInUser.token}` },
    });
    console.log(res);
    getAllBlogs();
  };

  return (
    <div className="col-12 col-md-5 col-lg-4 mb-5 mb-md-3 d-flex justify-content-center">
      <div className="col-11 p-3 shadow rounded-4 d-flex flex-column bg-light">
        <img
          src={blog.image}
          className="rounded-4 mb-3 img-fluid w-100"
          alt={blog.title}
        />

        <p className="fw-bold text-uppercase mb-1">
          {blog.category} &ensp;
          {blog.status === "draft" ? (
            <span className="fst-italic text-secondary opacity-75">DRAFT</span>
          ) : (
            <span className="text-secondary opacity-75">{displayDate}</span>
          )}
        </p>

        <h2 className="fw-bold fs-3 text-capitalize">{blog.title}</h2>

        <p style={snippetStyle} dangerouslySetInnerHTML={{__html:blog.content}}></p>
        {/* <p>{blog.content.substring(0, 120)}...</p> */}

        <Link
          to={`/blog/${blog.id}`}
          className="fw-bold fs-5 mt-auto text-primary text-decoration-underline"
        >
          Read More...
        </Link>

        <div className="d-flex gap-3 pt-2 align-items-center">
          <EditModal blog={blog} />

          <img
            onClick={() => handleDelete(blog.id)}
            className="opacity-75"
            src={deleteBtn}
            alt="delete"
            style={{ width: "24px", cursor: "pointer" }}
          />

          {blog.status === "draft" && (
            <img
              onClick={() => handlePublish(blog.id)}
              className="opacity-75"
              src={publishIcon}
              alt="publish"
              style={{ width: "24px", cursor: "pointer" }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashBlogCard;
