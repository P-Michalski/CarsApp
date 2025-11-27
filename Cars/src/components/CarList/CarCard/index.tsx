import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Check, Ellipsis, SquarePen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteCar } from "./DeleteCar";
import { EditCar } from "./EditCar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { type Car } from "@/models/Car";
import { cn } from "@/lib/utils";

type CarCardProps = {
  id: string;
  brand: string;
  model: string;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updatedData: Partial<Car>) => void;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
};

export const CarCard = ({
  id,
  brand,
  model,
  onDelete,
  onUpdate,
  isSelected,
  onToggleSelect,
}: CarCardProps) => {
  const navigate = useNavigate();
  const brandFormatted = brand.replace(/\s+/g, "-").toLowerCase();
  const logoSrc = `../../../src/assets/cars/logos/${brandFormatted}-logo.png`;
  const fallbackSrc = `../../../src/assets/cars/logos/not-found-logo.png`;

  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleCardButtonClick = () => {
    navigate(`/cars/${id}`);
  };

  return (
    <>
      <Card
        className={cn(
          "w-full max-w-sm transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer",
          isSelected && "ring-2 ring-primary shadow-lg"
        )}
        onClick={(e) => {
          if (
            e.target instanceof HTMLElement &&
            !e.target.closest("button") &&
            !e.target.closest("a") &&
            onToggleSelect
          ) {
            onToggleSelect(id);
          }
        }}
      >
        {isSelected && (
          <div className="absolute top-2 right-2 z-10 bg-primary text-primary-foreground rounded-full p-1">
            <Check className="h-4 w-4" />
          </div>
        )}
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl text-center">
            {brand} {model}
          </CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={(e) => e.stopPropagation()}
              >
                <Ellipsis />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Options</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
                <SquarePen />
                Edit
              </DropdownMenuItem>
              <DeleteCar CarId={id} onDelete={onDelete} />
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent>
          <img
            alt={`${brand}`}
            src={logoSrc}
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              if (!img.src.endsWith("not-found-logo.png")) {
                img.src = fallbackSrc;
              }
            }}
            className="mx-auto mb-4 object-contain"
          />
        </CardContent>
        <CardFooter className="mt-auto">
          <Button
            variant="outline"
            className="w-full"
            onClick={handleCardButtonClick}
          >
            View Details
          </Button>
        </CardFooter>
      </Card>

      <EditCar
        CarId={id}
        onUpdate={(updatedData) => onUpdate(id, updatedData)}
        isOpen={isEditOpen}
        onOpenChange={setIsEditOpen}
      />
    </>
  );
};
