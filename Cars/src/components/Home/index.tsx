import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 text-center">
      <Car className="w-24 h-24 text-primary mb-8" />
      <h1 className="text-4xl font-bold mb-4">Welcome to Cars Collection</h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
        Manage your car collection with ease. Browse, add, edit, delete and
        track all your vehicles in one place.
      </p>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link to="/cars">Browse Cars</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/add">Add New Car</Link>
        </Button>
      </div>
    </div>
  );
};
