import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface NoteCardProps {
    title: string;
    content: string;
    createdAt: string;
    onEdit?: () => void;
    onDelete?: () => void;
}

export const NoteCard = ({ title, content, createdAt, onEdit, onDelete }: NoteCardProps) => {
    return (
        <Card className="h-full flex flex-col justify-between hover:shadow-lg transition">

            {/* Header */}
            <CardHeader>
                <CardTitle className="line-clamp-1">{title}</CardTitle>

                <CardDescription>
                    {new Date(createdAt).toLocaleString()}
                </CardDescription>
            </CardHeader>

            {/* Content */}
            <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">
                    {content}
                </p>
            </CardContent>

            {/* Footer */}
            <CardFooter className="flex flex-col gap-2">
                <Button variant="outline" size="sm" className="w-full" onClick={onEdit}>
                    Edit
                </Button>

                <Button variant="destructive" size="sm" className="w-full" onClick={onDelete}>
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
};