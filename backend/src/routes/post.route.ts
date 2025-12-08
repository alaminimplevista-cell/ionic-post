import { Router } from "express";
import { PostController } from "../controllers/post.controller";  // Remove .js

const router = Router();

router.post('/',PostController.createOne)
router.get('/', PostController.getAll);
router.get('/:id', PostController.getOneById);
router.put('/:id', PostController.updatePost);
router.delete('/:id',PostController.deleteById)
export default router;