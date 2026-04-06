import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { axiosInstance } from "../routes/axios";
import { useNavigate } from "react-router-dom";
import Quill from "../components/Quill";

const CreateBlogPage = () => {
  const { loggedInUser, getAllBlogs } = useContext(AuthContext);

  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    category: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBlog({ ...newBlog, [name]: value });
  };

  const handleQuillChange = (htmlContent) => {
    setNewBlog((prev) => ({ ...prev, content: htmlContent }));
    // console.log(newBlog.content)
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const status = e.nativeEvent.submitter.value;
    const formData = new FormData(e.currentTarget);
    formData.append("status", status);
    formData.append("author", loggedInUser.userId);
    if (status === "published") {
      const now = new Date().toISOString();
      formData.append("date", now);
    }
    formData.append("content", newBlog.content);

    console.log("Entries:", Object.fromEntries(formData.entries()));

    const { data } = await axiosInstance.post("/blogs/", formData, {
      headers: { Authorization: `token ${loggedInUser.token}` },
    });
    console.log(data);
    getAllBlogs();
    navigate("/dashboard");
  };

  return (
    <div
      className="container-fluid d-flex flex-column align-items-center"
      style={{ minHeight: "calc(100vh - 100px)" }}
    >
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-md-7 col-lg-6 bg-white mt-3 p-3 rounded shadow">
          <form
            onSubmit={handleSubmit}
            className="d-flex flex-column align-items-center gap-2 gap-mdmb-4 mb-lg-1-3 gap-lg-4"
          >
            <h1 className="fs-2 fw-semibold">Create Blog</h1>

            <TextField
              required
              className="w-100"
              label="Title"
              variant="outlined"
              name="title"
              value={newBlog.title}
              onChange={handleChange}
            />

            {/* <TextField
              required
              className="w-100"
              label="Content"
              multiline
              rows={4}
              variant="outlined"
              name="content"
              value={newBlog.content}
              onChange={handleChange}
            /> */}

            <div className="w-100 mb-5 mb-md-3 mb-lg-1 mb-xl-0">
              {/* <label className="text-muted small mb-1 ms-1">Content *</label> */}
              <Quill value={newBlog.content} onChange={handleQuillChange} />
            </div>

            <TextField
              required
              select
              className="w-100 mt-1"
              label="Category"
              variant="outlined"
              name="category"
              value={newBlog.category}
              onChange={handleChange}
              helperText="Please select your category"
            >
              <MenuItem value="travel">Travel</MenuItem>
              <MenuItem value="finance">Finance</MenuItem>
              <MenuItem value="technology">Technology</MenuItem>
              <MenuItem value="lifestyle">Lifestyle</MenuItem>
              <MenuItem value="entertainment">Entertainment</MenuItem>
            </TextField>

            <input
              required
              className="form-control"
              type="file"
              name="image"
              id="image"
              onChange={handleChange}
              style={{ cursor: "pointer" }}
            />

            <div className="w-100 d-flex flex-column gap-2">
              <Button
                className="w-100"
                sx={{
                  background: "#51a1ff",
                  color: "white",
                  fontWeight: "bold",
                  padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
                  borderRadius: "4px",
                }}
                variant="contained"
                type="submit"
                name="status"
                value="draft"
              >
                Save
              </Button>
              <Button
                className="w-100"
                sx={{
                  background: "#0061ff",
                  color: "white",
                  fontWeight: "bold",
                  padding: { xs: "4px 8px", md: "8px 16px", lg: "12px 24px" },
                  borderRadius: "4px",
                }}
                variant="contained"
                type="submit"
                name="status"
                value="published"
              >
                Publish
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateBlogPage;
