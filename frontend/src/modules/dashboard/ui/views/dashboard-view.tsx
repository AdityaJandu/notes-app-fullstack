"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/services/auth";
import { useRouter } from "next/navigation";
import { NoteCard } from "../../../notes/ui/components/note-card";
import { getAllNotes, deleteNote } from "@/services/notes";
import * as z from "zod";
import { useEffect, useState } from "react";
import { LoadingState } from "@/components/self/loading-state";
import { ErrorState } from "@/components/self/error-state";
import { EmptyState } from "@/components/self/empty-state";

// Schema for array of notes
const noteSchema = z.array(
    z.object({
        id: z.string(),
        title: z.string(),
        content: z.string(),
        createdAt: z.string(), // backend sends string
    })
);

// Type from schema
type NoteType = z.infer<typeof noteSchema>;

export const DashboardView = () => {
    const router = useRouter();

    const [data, setData] = useState<NoteType>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchNotes = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await getAllNotes();

                const parsedData = noteSchema.parse(response.notes);

                setData(parsedData);
            } catch (error) {
                console.error("Failed to fetch notes:", error);
                setError("Failed to load notes. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();
    }, []);

    const handleLogout = () => {
        try {
            logout();
            router.replace("/sign-in");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    // Delete Note:
    const handleDeleteNote = async (noteId: string) => {
        try {
            await deleteNote(noteId);
        } catch (error) {
            console.log(error);
        } finally {
            // Optimistically update the UI by removing the note from the list
            setData((prevData) => prevData.filter((note) => note.id !== noteId));
        }
    };

    if (loading) {
        return (
            <LoadingState title="Loading your notes..." description="Please wait while we fetch your notes from the server." />
        );
    }

    if (error) {
        return (
            <ErrorState title="Error loading notes" description={error} />
        );
    }

    return (
        <div className="flex flex-col gap-4 p-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <div className="flex gap-4">
                    <Button variant="default" className="ml-4" onClick={() => router.push("/notes/create-note")}>Create Note</Button>
                    <Button variant="destructive" onClick={handleLogout}>Logout</Button>
                </div>
            </div>

            {/* Notes */}
            {data.length === 0 ? (
                <EmptyState title="No notes found" description="You haven't created any notes yet." />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.map((note) => (
                        <NoteCard
                            key={note.id}
                            title={note.title}
                            content={note.content}
                            createdAt={note.createdAt}
                            onEdit={() => router.push(`/notes/edit-note/${note.id}`)}
                            onDelete={() => handleDeleteNote(note.id)}
                        />
                    ))}
                </div>
            )}
        </div >
    );
};