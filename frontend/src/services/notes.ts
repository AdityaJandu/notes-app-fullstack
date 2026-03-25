import { api } from "../lib/api";

export const createNote = async (title: string, content: string) => {
    return api("/notes", {
        method: "POST",
        body: JSON.stringify({ title, content }),
    });
};

export const getAllNotes = async () => {
    return api("/notes", {
        method: "GET",
    });
};

export const getNoteById = async (noteId: string) => {
    return api(`/notes/${noteId}`, {
        method: "GET",
    });
};

export const updateNote = async (noteId: string, title: string, content: string) => {
    return api(`/notes/${noteId}`, {
        method: "PUT",
        body: JSON.stringify({ title, content }),
    });
};

export const deleteNote = async (noteId: string) => {
    return api(`/notes/${noteId}`, {
        method: "DELETE",
    });
};