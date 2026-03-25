"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { OctagonAlertIcon } from "lucide-react";
import { getNoteById, updateNote } from "@/services/notes";
import { Card, CardContent } from "@/components/ui/card";
import { LoadingState } from "@/components/self/loading-state";
import { ErrorState } from "@/components/self/error-state";


const formSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    content: z.string().min(1, { message: "Content is required" }),
});

interface EditNoteViewProps {
    noteId: string;
}

export const EditNoteView = ({ noteId }: EditNoteViewProps) => {
    const router = useRouter();


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            content: "",
        },
    });



    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const [note, setNote] = useState<z.infer<typeof formSchema> | null>(null);



    useEffect(() => {
        setError(null);
        setLoading(true);
        // Fetch the existing note data and populate the form
        // You can use the note ID from the URL to fetch the specific note

        const fetchNote = async () => {
            try {
                const response = await getNoteById(noteId);

                form.setValue("title", response.note.title);
                form.setValue("content", response.note.content);

                setNote({
                    title: response.note.title,
                    content: response.note.content,
                });
            } catch (error) {
                setError((error as Error).message || "An error occurred while fetching the note. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchNote();

    }, [noteId, form]);

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        // Implementation for submitting the edited note
        setError(null);
        setLoading(true);

        try {
            await updateNote(noteId, values.title, values.content);
        } catch (error) {
            setError((error as Error).message || "An error occurred while updating the note. Please try again.");
        } finally {
            setLoading(false);
        }

        router.push("/");

    };

    if (loading) {
        return (
            <LoadingState title="Loading note..." description="Please wait while we fetch the note details from the server." />
        );
    }

    if (error) {
        return (
            <ErrorState title="Error loading note" description={error} />
        );
    }

    return (
        <div className="flex flex-col p-6">
            <Card className="overflow-hidden p-0">
                <CardContent >
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8">
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col items-center text-center">
                                    <h1 className="text-2xl font-semibold">Create Note</h1>
                                    <p className="text-muted-foreground text-balance">Fill in the details to create a new note</p>
                                </div>

                                <div className="grid gap-3">
                                    <FormField
                                        control={form.control}
                                        name="title"
                                        render={({ field }) => {
                                            return <FormItem>
                                                <FormLabel htmlFor="title">Title</FormLabel>
                                                <Input
                                                    id="title" type="text" placeholder="Note title" {...field} />
                                                <FormMessage />
                                            </FormItem>;
                                        }}
                                    />
                                </div>



                                <div className="grid gap-3">
                                    <FormField
                                        control={form.control}
                                        name="content"
                                        render={({ field }) => {
                                            return <FormItem>
                                                <FormLabel htmlFor="content">Content</FormLabel>
                                                <Input
                                                    id="content" type="text" placeholder="Note content" {...field} />
                                                <FormMessage />
                                            </FormItem>;
                                        }}
                                    />
                                </div>

                                {!!error &&
                                    <Alert className="bg-destructive/30 ">
                                        <OctagonAlertIcon className="w-4 h-4 text-destructive" />
                                        <AlertTitle >
                                            {error}
                                        </AlertTitle>
                                    </Alert>
                                }

                                {loading && <Button disabled size="sm">
                                    <Spinner />
                                    Editing note...
                                </Button>
                                }

                                {!loading && <Button type="submit"  >
                                    Edit Note
                                </Button>}

                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};