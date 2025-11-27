import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { EditCarForm } from "./EditCarForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { type Car } from "@/models/Car";
import axios from "axios";
import { toast } from "sonner";
import { RotateCcw } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Spinner } from "@/components/ui/spinner";

interface EditCarProps {
  CarId: string;
  onUpdate: (updatedData: Partial<Car>) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditCar = ({
  CarId,
  onUpdate,
  isOpen,
  onOpenChange,
}: EditCarProps) => {
  const [formData, setFormData] = useState<Partial<Car> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [originalData, setOriginalData] = useState<Partial<Car> | null>(null);
  const [resetData, setResetData] = useState<Partial<Car> | null>(null);

  const handleSave = async () => {
    if (
      originalData &&
      JSON.stringify(formData) === JSON.stringify(originalData)
    ) {
      onOpenChange(false);
      toast("No changes were made", {
        action: {
          label: "Ok",
          onClick: () => console.log("Confirmation clicked"),
        },
      });
      return;
    }

    const form = document.querySelector("form");
    if (form && !form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setIsSaving(true);

    if (!formData) {
      setIsSaving(false);
      toast.error("No form data to save");
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await axios.put(`https://localhost:7115/api/cars/${CarId}`, formData);
      onOpenChange(false);
      onUpdate(formData);
      toast.success("Car details updated successfully");
    } catch (error) {
      console.error("Error updating car:", error);
      toast.error("Failed to update car details");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (originalData) {
      setResetData({ ...originalData });
      setFormData({ ...originalData });
      toast.info("Form has been reset to original values", {
        position: "top-center",
      });
    }
  };

  const hasChanges =
    originalData && JSON.stringify(formData) !== JSON.stringify(originalData);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col h-full overflow-hidden">
        <SheetHeader>
          <SheetTitle>Edit Car</SheetTitle>
          <SheetDescription>
            Make changes to the car details here. Click save when you&apos;re
            done.
          </SheetDescription>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                className="absolute top-1.5 right-10"
                variant="ghost"
                size="icon"
                onClick={handleReset}
                disabled={!hasChanges || isSaving}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reset to original values</TooltipContent>
          </Tooltip>
        </SheetHeader>

        <Separator />

        <ScrollArea className="flex-1 min-h-0">
          <EditCarForm
            CarId={CarId}
            onFormChange={setFormData}
            onOriginalDataLoad={setOriginalData}
            resetToOriginal={resetData}
          />
        </ScrollArea>

        <Separator />

        <SheetFooter>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Spinner /> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
          <SheetClose asChild>
            <Button variant="outline" className="w-full">
              Cancel
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
