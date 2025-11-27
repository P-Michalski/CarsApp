import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { Braces, CarFront, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import sampleData from "@/sample-data.json";
import { useState } from "react";
import { toast } from "sonner";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export const NoCars = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleAddSampleData = async () => {
    setIsLoading(true);
    setProgress(0);

    try {
      let completedCount = 0;

      // ✅ Dodawaj samochody sekwencyjnie z progress
      for (const car of sampleData) {
        await axios.post("https://localhost:7115/api/cars", car);
        completedCount++;
        setProgress((completedCount / sampleData.length) * 100);

        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      toast.success("Sample data added successfully!", {
        description: `${sampleData.length} cars have been added to your collection.`,
      });

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error("Error adding sample data:", error);
      toast.error("Failed to add sample data", {
        description: "Please try again later.",
      });
    } finally {
      setIsLoading(false);
      setProgress(0);
    }
  };

  return (
    <div className="container mx-auto flex h-[80vh] items-center justify-center">
      <Card className="w-md p-0">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CarFront className="h-24 w-24 text-muted-foreground" />
            </EmptyMedia>
            <EmptyTitle>No Cars Available</EmptyTitle>
            <EmptyDescription>
              There are currently no cars to display. Please add your first car
              to get started.
            </EmptyDescription>
          </EmptyHeader>

          <EmptyContent>
            <div className="flex flex-col">
              <Button variant="link" asChild>
                <Link to="/add">Add a New Car</Link>
              </Button>

              <p className="mb-2 text-center text-muted-foreground">or</p>

              {isLoading && (
                <div className="space-y-2">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-center text-muted-foreground">
                    Adding cars... {Math.round(progress)}%
                  </p>
                </div>
              )}

              <HoverCard>
                <HoverCardTrigger asChild>
                  <Button
                    variant="outline"
                    onClick={handleAddSampleData}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Adding cars...
                      </>
                    ) : (
                      `Add Sample Data`
                    )}
                  </Button>
                </HoverCardTrigger>
                <HoverCardContent className="w-100">
                  <div className="flex justify-between gap-4">
                    <Braces className="h-16 w-16" />
                    <div className="space-y-1">
                      <p>
                        This will add {sampleData.length} sample cars to your
                        collection.
                      </p>

                      <pre className="bg-muted p-3 rounded text-xs overflow-x-auto border">
                        {JSON.stringify(sampleData[0], null, 2)}
                      </pre>
                      <p className="text-xs text-muted-foreground">
                        ...and {sampleData.length - 1} more cars
                      </p>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </div>
          </EmptyContent>
        </Empty>
      </Card>
    </div>
  );
};
