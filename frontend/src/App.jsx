import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPosts, createPost, deletePost } from "./api";

export default function App() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: "", author: "", content: "" });

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  const addMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setForm({ title: "", author: "", content: "" });
    },
  });

  const removeMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(form);
  };

  return (
    <div className="container">
      <h1>MERN Blog</h1>

      <form className="card" onSubmit={onSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
        <input name="author" placeholder="Author" value={form.author} onChange={onChange} required />
        <textarea name="content" placeholder="Write your post..." rows="4" value={form.content} onChange={onChange} required />
        <button type="submit" disabled={addMutation.isPending}>
          {addMutation.isPending ? "Publishing..." : "Publish Post"}
        </button>
        {addMutation.isError && <p className="error">{addMutation.error.message}</p>}
      </form>

      {isLoading && <p>Loading posts...</p>}
      {error && <p className="error">Could not load posts: {error.message}</p>}
      {posts?.length === 0 && <p>No posts yet. Create the first one!</p>}

      {posts?.map((post) => (
        <article className="card" key={post._id}>
          <h2>{post.title}</h2>
          <small>
            by {post.author} · {new Date(post.createdAt).toLocaleString()}
          </small>
          <p>{post.content}</p>
          <button className="danger" onClick={() => removeMutation.mutate(post._id)}>
            Delete
          </button>
        </article>
      ))}
    </div>
  );
}
