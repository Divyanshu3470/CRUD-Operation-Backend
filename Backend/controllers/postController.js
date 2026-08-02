import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      content: req.body.content,
      image: req.file.path,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().sort({
    createdAt: -1,
  });

  res.json(posts);
};

export const deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted",
  });
};

export const updatePost = async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  res.json(post);
};