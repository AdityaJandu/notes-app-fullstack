import mongoose from "mongoose";
import Note from "../models/note_model.js";

// Create a new note
export async function createNote(req, res) {
    try {
        const { title, content } = req.body;

        const newNote = await Note.create({
            title,
            content,
            userId: req.userId,
        });

        res.status(201).json({
            note: {
                id: newNote._id.toString(),
                title: newNote.title,
                content: newNote.content,
                createdAt: newNote.time,
            },
        });
    } catch (error) {
        console.error("Error creating note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Get all notes for the authenticated user
export async function getNotes(req, res) {
    try {
        const userId = req.userId;

        const notes = await Note.find({ userId })
            .sort({ time: -1 }) // latest first
            .lean();

        const formattedNotes = notes.map((note) => ({
            id: note._id.toString(),
            title: note.title,
            content: note.content,
            createdAt: note.time,
        }));

        res.status(200).json({ notes: formattedNotes });
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Get single note by ID
export async function getNoteById(req, res) {
    try {
        const { noteId } = req.params;
        const userId = req.userId;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const note = await Note.findOne({ _id: noteId, userId }).lean();

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            note: {
                id: note._id.toString(),
                title: note.title,
                content: note.content,
                createdAt: note.time,
            },
        });
    } catch (error) {
        console.error("Error fetching note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Update note
export async function updateNote(req, res) {
    try {
        const { noteId } = req.params;
        const { title, content } = req.body;
        const userId = req.userId;

        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const updatedNote = await Note.findOneAndUpdate(
            { _id: noteId, userId },
            { title, content },
            { new: true }
        ).lean();

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            note: {
                id: updatedNote._id.toString(),
                title: updatedNote.title,
                content: updatedNote.content,
                createdAt: updatedNote.time,
            },
        });
    } catch (error) {
        console.error("Error updating note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Delete note
export async function deleteNote(req, res) {
    try {
        const { noteId } = req.params;
        const userId = req.userId;

        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const deletedNote = await Note.findOneAndDelete({
            _id: noteId,
            userId,
        });

        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}