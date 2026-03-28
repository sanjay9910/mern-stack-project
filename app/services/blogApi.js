import API from "./api";

export const createBlogApi = (formData) =>
  API.post("/blog/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  export const getSingleBlogApi = (id) =>
  API.get(`/blog/${id}`);

  export const likeBlogApi = (id) =>
  API.post(`/blog/like/${id}`);

export const commentApi = (id, data) =>
  API.post(`/blog/comments/${id}`, data);