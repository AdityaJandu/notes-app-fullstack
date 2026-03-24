import express from 'express';
import { createNote, getNotes, getNoteById } from '../controllers/note_controller.js';
const router = express.Router();

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:noteId", getNoteById);

export default router;
