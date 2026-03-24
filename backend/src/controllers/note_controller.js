import express from 'express';
import Note from '../models/note_model.js';

// Create a new note:
export async function createNote(req, res) {
    try {
        const data = req.body;

        // Create Note:
        const newNote = new Note({
            title: data.title,
            content: data.content,
            userId: req.userId,
        });

        // Save Note:
        await newNote.save();

        // Response:
        res.status(201).json({ message: "Note created successfully", note: newNote });

    } catch (error) {
        console.error("Found an error while creating the note");
        res.status(500).json({ message: "Internal server error" });
    }
}

// Get all notes for a user:
export async function getNotes(req, res) {
    try {
        const userId = req.userId;

        // Fetch notes for the user:
        const notes = await Note.find({ userId });

        // Response:
        res.status(200).json({ notes });


    } catch (error) {
        console.error("Found an error while fetching notes");
        res.status(500).json({ message: "Internal server error" });
    }
};

// Get a note by ID:
export async function getNoteById(req, res) {
    try {
        const { noteId } = req.params;
        const userId = req.userId;

        // Fetch the note:
        const note = await Note.findOne({ _id: noteId, userId });

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        // Response:
        res.status(200).json({ note });

    } catch (error) {
        console.error("Found an error while fetching the note");
        res.status(500).json({ message: "Internal server error" });
    }
};