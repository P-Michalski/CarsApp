import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Card } from "../ui/card";
import { Braces } from "lucide-react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="container mx-auto flex h-[80vh] items-center justify-center">
      <Card className="w-md p-0">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Braces className="h-24 w-24 text-muted-foreground" />
            </EmptyMedia>
            <EmptyTitle>404 Not Found</EmptyTitle>
            <EmptyDescription>
              The page you are looking for does not exist. Please check the URL
              or return to the homepage.
            </EmptyDescription>
          </EmptyHeader>

          <EmptyContent>
            <div className="flex">
              <Button variant="link" asChild>
                <Link to="/">Return to Homepage</Link>
              </Button>
            </div>
          </EmptyContent>
        </Empty>
      </Card>
    </div>
  );
};
