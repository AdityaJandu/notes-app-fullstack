import { EditNoteView } from "@/modules/notes/ui/views/edit-note-view";

// 1. Wrap your params type in a Promise
interface PageProps {
    params: Promise<{ id: string }>;
}

// 2. Make the component async
const Page = async ({ params }: PageProps) => {
    // 3. Await the params to unwrap them
    const resolvedParams = await params;
    const id = resolvedParams.id;

    console.log(id);

    return (
        <EditNoteView noteId={id} />
    );
};

export default Page;