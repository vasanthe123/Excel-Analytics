import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

export const addComment = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comment = await Comment.create({
    post: post._id, user: req.user._id, content: req.body.content
  });
  res.status(201).json(await comment.populate("user", "name"));
};

export const getComments = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comments = await Comment.find({ post: post._id })
    .populate("user", "name")
    .sort({ createdAt: -1 });
  res.json(comments);
};
