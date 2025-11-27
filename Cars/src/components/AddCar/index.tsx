import { Separator } from "@/components/ui/separator";

import { AddCarForm } from "./AddCarForm";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Button } from "../ui/button";
import { useState } from "react";
import type { Car } from "@/models/Car";
import axios from "axios";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

export const AddCar = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Car> | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState({
    year: "",
    month: "",
    day: "",
    bodyType: "",
    fuelType: "",
  });
  const [formKey, setFormKey] = useState(0);

  const handleAddCar = async () => {
    setFieldErrors({});
    const errors: Record<string, string> = {};

    if (!formState.year) errors.year = "Year is required";
    if (!formState.month) errors.month = "Month is required";
    if (!formState.day) errors.day = "Day is required";
    if (!formState.bodyType) errors.bodyType = "Body type is required";
    if (!formState.fuelType) errors.fuelType = "Fuel type is required";

    setFieldErrors(errors);

    const form = document.querySelector("form");
    const isFormValid = form?.checkValidity();

    if (!isFormValid) {
      form?.reportValidity();
    }

    if (Object.keys(errors).length > 0 || !isFormValid) {
      toast.error("Please fill out all required fields", {
        position: "top-center",
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await axios.post(`https://localhost:7115/api/cars`, formData);
      toast.success("Car created successfully", { position: "top-center" });
      setFormData(null);
      setFormState({
        year: "",
        month: "",
        day: "",
        bodyType: "",
        fuelType: "",
      });
      setFormKey((prevKey) => prevKey + 1); // Reset form by changing key
    } catch (error) {
      console.error("Error creating car:", error);
      toast.error("Failed to create car");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh-4rem)] p-4">
      <Card className="w-full max-w-2xl h-full md:max-h-[80vh]">
        <CardHeader>
          <CardTitle>Add New Car</CardTitle>
          <CardDescription>
            Fill out the form below to add a new car to your collection.
          </CardDescription>
        </CardHeader>

        <Separator />
        <CardContent className="flex flex-col h-full overflow-hidden">
          <ScrollArea className="flex-1 min-h-0">
            <AddCarForm
              key={formKey}
              onFormChange={setFormData}
              fieldErrors={fieldErrors}
              setFieldErrors={setFieldErrors}
              onFormStateChange={setFormState}
            />
          </ScrollArea>
        </CardContent>
        <Separator />

        <CardFooter>
          <Button onClick={handleAddCar} disabled={loading} className="w-full">
            {loading ? (
              <>
                <Spinner /> Adding Car...
              </>
            ) : (
              "Add Car"
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
