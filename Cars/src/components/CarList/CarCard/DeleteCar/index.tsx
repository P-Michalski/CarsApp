import { Trash } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import axios from "axios";

interface DeleteCarProps {
    CarId: string;
    onDelete: (id: string) => void;
}

export const DeleteCar = ({ CarId, onDelete }: DeleteCarProps) => {
    const handleDelete = (id: string) => {
        axios.delete(`https://localhost:7115/api/cars/${id}`)
            .then(() => {
                onDelete(id);
                const date = new Date(Date.now());
                toast("Car has been deleted", {
                    description: "Deleted at: " + date.toLocaleString(),
                    action: {
                        label: "Ok",
                        onClick: () => console.log("Confirmation clicked"),
                    },
                })
            })
            .catch((error) => {
                console.error("Error deleting car:", error);
            });
    };

    return (
        <DropdownMenuItem
            className="text-red-800"
            onSelect={(event) => {
                event.preventDefault();
            }}
        >
            <AlertDialog>
                <AlertDialogTrigger className="flex gap-2 w-full">
                    <Trash className="text-red-800" />
                    Delete
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to delete this car?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone.
                            This will permanently delete the car from the database.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => handleDelete(CarId)}
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </DropdownMenuItem>
    )
};