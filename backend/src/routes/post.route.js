import { Router } from "express";
import { createPost,getPosts,updatePost,deletePost } from "../controllers/post.controller.js";

const router = Router();

router.route("/create").post(createPost);
router.route("/getPosts").get(getPosts);
router.route("/update/:id").patch(updatePost);//patch to update specific fields, put to update whole document
router.route("/delete/:id").delete(deletePost);

export default router;