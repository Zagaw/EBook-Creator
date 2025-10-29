import { Router } from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { createBook, deleteBook, getBookById, getBooks, updateBook, updateBookCover } from "../controller/bookController.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = Router();

router.use(protect);

router.route("/").post(createBook).get(getBooks);
router.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);
router.route("/cover/:id").put(upload, updateBookCover);

export default router;