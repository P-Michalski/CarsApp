import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Card } from "@/components/ui/card";
import { Braces } from "lucide-react";
import { Link } from "react-router-dom";

export const DetailsNotFound = () => {
  return (
    <div className="container mx-auto flex h-[80vh] items-center justify-center">
      <Card className="w-md p-0">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Braces className="h-24 w-24 text-muted-foreground" />
            </EmptyMedia>
            <EmptyTitle>Car Details Not Found</EmptyTitle>
            <EmptyDescription>
              The car of which details you are looking for doesn&apos;t exist.
              Please check the URL or return to the homepage.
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
