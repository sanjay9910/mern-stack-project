import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "@/app/services/api";
import { createBlogApi } from "@/app/services/blogApi";
// GET BLOGS
export const fetchBlogs = createAsyncThunk(
  "blog/fetchBlogs",
  async () => {
    const res = await API.get("/blog/getAllBlogs");
    return res.data.blogs;
  }
);

// LIKE
export const likeBlog = createAsyncThunk(
  "blog/likeBlog",
  async (id) => {
    const res = await API.post(`/blog/like/${id}`);
    return { id, data: res.data };
  }
);

const blogSlice = createSlice({
  name: "blog",
  initialState: {
    blogs: [],
  },
  extraReducers: (builder) => {
    builder.addCase(fetchBlogs.fulfilled, (state, action) => {
      state.blogs = action.payload;
    });

    builder.addCase(likeBlog.fulfilled, (state, action) => {
      const blog = state.blogs.find(
        (b) => b._id === action.payload.id
      );

      if (blog) {
        blog.totalLikes = action.payload.data.totalLikes;
      }
    });
  },
});

export const createBlog = createAsyncThunk(
  "blog/createBlog",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await createBlogApi(formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export default blogSlice.reducer;