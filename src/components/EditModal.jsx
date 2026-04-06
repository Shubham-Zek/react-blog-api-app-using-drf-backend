import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { useContext, useEffect, useState } from "react";
import { axiosInstance } from "../routes/axios";
import { AuthContext } from "../context/AuthContext";
import editBtn from "../assets/edit-button.png";
import Quill from "./Quill";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
    // width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function EditModal({ blog }) {
  const { loggedInUser, getAllBlogs, blogs } = useContext(AuthContext);

  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => setOpen(false);
  const [editBlog, setEditBlog] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditBlog({ ...editBlog, [name]: value });
  };

  const handleQuillChange = (htmlContent) => {
    setEditBlog((prev) => ({ ...prev, content: htmlContent }));
    console.log(editBlog.content);
  };

  useEffect(() => {
    setEditBlog(blog);
  }, [blogs, blog]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    handleClose();
    const formData = new FormData(e.currentTarget);
    formData.append("content", editBlog.content);
    const image = formData.get("image");

    if (!image.name) formData.delete("image");

    const res = await axiosInstance.patch(`/blogs/${blog.id}/`, formData, {
      headers: { Authorization: `token ${loggedInUser.token}` },
    });
    console.log(res);
    getAllBlogs();
  };

  return (
    <div>
      <img
        onClick={handleOpen}
        role="button"
        src={editBtn}
        alt="edit"
        style={{ width: "24px", cursor: "pointer" }}
      />

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className="col-12 col-md-8 col-lg-6 mx-auto" sx={style}>
          <form
            className="d-flex flex-column gap-2 gap-md-3 gap-lg-4"
            onSubmit={handleSubmit}
            style={{ cursor: "default" }}
          >
            <legend>
              <h1 className="fs-2 text-center fw-semibold">Edit Blog</h1>
            </legend>

            <TextField
              required
              className="w-100"
              label="Title"
              variant="outlined"
              name="title"
              value={editBlog.title}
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
              value={editBlog.content}
              onChange={handleChange}
            /> */}

            <div className="w-100 mb-5 mb-md-4 mb-lg-2">
              {/* <label className="text-muted small mb-1 ms-1">Content *</label> */}
              <Quill value={editBlog.content} onChange={handleQuillChange} />
            </div>

            <TextField
              required
              select
              className="w-100 mt-4 mt-md-0 "
              label="Category"
              variant="outlined"
              name="category"
              value={editBlog.category}
              onChange={handleChange}
              helperText="Please select your category"
            >
              <MenuItem value="travel">Travel</MenuItem>
              <MenuItem value="finance">Finance</MenuItem>
              <MenuItem value="technology">Technology</MenuItem>
              <MenuItem value="lifestyle">Lifestyle</MenuItem>
              <MenuItem value="entertainment">Entertainment</MenuItem>
            </TextField>

            <div className="">
              <label className="form-label d-block">Current Image</label>
              <img
                src={editBlog.image}
                alt="current"
                style={{ width: "112px" }}
                className="rounded border"
              />
            </div>

            <input
              className="form-control"
              type="file"
              name="image"
              id="image"
              onChange={handleChange}
              style={{ cursor: "pointer" }}
            />

            <div className="d-flex justify-content-center gap-3 mt-2">
              <button type="submit" className="btn btn-success px-4 py-2">
                Save
              </button>
              <button
                type="button"
                className="btn btn-danger px-4 py-2"
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </form>
        </Box>
      </Modal>
    </div>
  );
}
