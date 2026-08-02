import express from "express";

import upload from "../middleware/upload.js";

import {createPost, getPosts, getPost, updatePost, deletePost} from "../controllers/postController.js";

const router = express.Router();

router.get("/", getPosts);

router.get("/:id", getPost);

router.post("/", upload.single("image"), createPost);

router.put("/:id", updatePost);

router.delete("/:id", deletePost);

export default router;