import Post from "../models/Post.js";
import slugify from "slugify";

export const createPost = async (req, res) => {
  const { title, content, tags } = req.body;
  const slug = slugify(title, { lower: true, strict: true });
  const exists = await Post.findOne({ slug });
  if (exists) return res.status(409).json({ message: "Title already used" });

  const post = await Post.create({
    title, slug, content, tags: (tags || []).map(t => t.trim()),
    author: req.user._id
  });
  res.status(201).json(post);
};

export const getPosts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const q = req.query.q?.trim();
  const filter = q ? { title: { $regex: q, $options: "i" } } : {};
  const [items, total] = await Promise.all([
    Post.find(filter).populate("author", "name").sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(limit),
    Post.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
};

export const getPost = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug }).populate("author", "name");
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
};

export const updatePost = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.author.toString() !== req.user.id && !req.user.isAdmin)
    return res.status(403).json({ message: "Forbidden" });

  post.title = req.body.title ?? post.title;
  post.content = req.body.content ?? post.content;
  post.tags = req.body.tags ?? post.tags;
  if (req.body.title) post.slug = slugify(req.body.title, { lower: true, strict: true });

  const saved = await post.save();
  res.json(saved);
};

export const deletePost = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.author.toString() !== req.user.id && !req.user.isAdmin)
    return res.status(403).json({ message: "Forbidden" });

  await post.deleteOne();
  res.json({ message: "Post deleted" });
};
