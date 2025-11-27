import { TriangleAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { useState } from "react";
import { Spinner } from "../ui/spinner";

export const Error = () => {
  const [loading, setLoading] = useState(false);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  return (
    <div className="container mx-auto flex h-[80vh] items-center justify-center">
      <Card className="w-md">
        <CardHeader className="grid grid-cols-1 items-center justify-center space-x-4">
          <TriangleAlert className="mx-auto h-20 w-20 text-red-600" />
          <CardTitle className="text-3xl mx-auto">Error</CardTitle>
          <CardDescription className="mx-auto text-lg text-center">
            An unexpected error has occured while fetching the car list. Please
            try again later.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button className="mx-auto" onClick={handleRefresh}>
            {loading ? <Spinner /> : "Try again"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
