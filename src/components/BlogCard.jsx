import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const dateStr = blog.date;
  let displayDate = "";
  if (dateStr !== null) {
    displayDate = new Date(dateStr).toString().slice(4, 21);
  }

  const snippetStyle = {
    display: "-webkit-box",
    WebkitLineClamp: "2",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    // textOverflow: 'ellipsis',
  };

  return (
    <div className="col-12 col-md-5 col-lg-4 mb-5 mb-md-3 d-flex justify-content-center">
      <div className="col-11 p-3 shadow rounded-4 bg-light d-flex flex-column">
        <img
          src={blog.image}
          className="rounded-4 mb-3 img-fluid w-100"
          alt={blog.title}
        />

        <p className="fw-bold text-uppercase mb-1">
          {blog.category} &ensp;
          <span className="text-secondary opacity-75">
            {displayDate}
          </span>
        </p>

        <h2 className="fw-bold fs-3 text-capitalize">{blog.title}</h2>

        <p
          style={snippetStyle}
          dangerouslySetInnerHTML={{ __html: blog.content }}
        ></p>
        {/* <p>{blog.content.substring(0, 120)}...</p> */}
p
        <Link
          to={`/blog/${blog.id}`}
          className="fw-bold fs-5 mt-auto text-primary text-decoration-underline"
        >
          Read More...
        </Link>

        <p className="border-top border-secondary-subtle mt-auto pt-2 mb-0 d-flex justify-content-between ">
          <span>
            Author:{" "}
            <span className="text-capitalize fw-semibold text-primary opacity-75">
              {blog.author.username}
            </span>
          </span>
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
