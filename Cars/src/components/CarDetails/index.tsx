import axios from "axios";
import { useEffect, useState } from "react";
import { BodyTypeMap, FuelTypeMap, type Car } from "@/models/Car";
import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loading } from "../Loading";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Fuel,
  Gauge,
  Package,
  Car as CarIcon,
  DoorOpen,
  Droplet,
  ImageOff,
} from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { DetailsNotFound } from "./DetailsNotFound";
import { ScrollToTopButton } from "../ScrollToTopButton";
import carImg from "@/assets/cars/logos/not-found-logo.png";

interface WikiImageInfo {
  url: string;
  extmetadata?: {
    Artist?: { value: string };
    LicenseShortName?: { value: string };
  };
}

interface WikiResponse {
  query?: {
    pages: Record<
      string,
      {
        imageinfo?: WikiImageInfo[];
      }
    >;
  };
}

interface CarImageResult {
  url: string;
  attribution: string;
}

export const CarDetails = () => {
  const params = useParams();
  const CarId = params.id;

  const [loading, setLoading] = useState<boolean>(true);
  const [carDetails, setCarDetails] = useState<Car | null>(null);
  const [carImage, setCarImage] = useState<CarImageResult | null>(null);

  const getWikiCarImage = async (
    brand: string,
    model: string
  ): Promise<CarImageResult | null> => {
    try {
      const searchTerm = `${brand} ${model} car`;
      const response = await axios.get<WikiResponse>(
        "https://commons.wikimedia.org/w/api.php",
        {
          params: {
            action: "query",
            format: "json",
            generator: "search",
            gsrnamespace: 6, // Szukamy tylko plików
            gsrlimit: 1,
            gsrsearch: searchTerm,
            prop: "imageinfo",
            iiprop: "url|extmetadata",
            origin: "*",
          },
        }
      );

      const pages = response.data.query?.pages;
      if (!pages) return null;

      const firstPageId = Object.keys(pages)[0];
      const info = pages[firstPageId].imageinfo?.[0];

      if (!info) return null;

      const rawAuthor = info.extmetadata?.Artist?.value || "Unknown author";
      const cleanAuthor = rawAuthor.replace(/<[^>]*>?/gm, "");
      const license =
        info.extmetadata?.LicenseShortName?.value || "License info unavailable";

      return {
        url: info.url,
        attribution: `Image source: Wikimedia Commons. Author: ${cleanAuthor} (${license})`,
      };
    } catch (error) {
      console.error("Error fetching car image:", error);
      return null;
    }
  };

  const fetchCarDetails = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setLoading(true);
    axios
      .get(`https://localhost:7115/api/cars/${CarId}`)
      .then((response) => {
        setCarDetails(response.data);
      })
      .catch(() => {
        console.error("Error fetching car details");
      })
      .finally(() => {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      });
  };

  useEffect(() => {
    fetchCarDetails();
  }, [CarId]);

  useEffect(() => {
    if (carDetails) {
      getWikiCarImage(carDetails.brand, carDetails.model).then((url) => {
        if (url) {
          setCarImage(url);
        }
      });
    }
  }, [carDetails]);

  if (loading) {
    return <Loading />;
  }

  if (!carDetails) {
    return <DetailsNotFound />;
  }

  const imageUrl = carImage ? carImage.url : carImg;

  const carSpecs = [
    {
      icon: DoorOpen,
      label: "Doors",
      value: carDetails.doorsNumber,
    },
    {
      icon: Package,
      label: "Luggage Capacity",
      value: `${carDetails.luggageCapacity} L`,
    },
    {
      icon: Gauge,
      label: "Engine Capacity",
      value: `${carDetails.engineCapacity} cc`,
    },
    {
      icon: Fuel,
      label: "Fuel Type",
      value: FuelTypeMap[carDetails.fuelType],
    },
    {
      icon: Droplet,
      label: "Fuel Consumption",
      value: `${carDetails.carFuelConsumption} L/100km`,
    },
    {
      icon: CarIcon,
      label: "Body Type",
      value: BodyTypeMap[carDetails.bodyType],
    },
    {
      icon: Calendar,
      label: "Production Date",
      value: new Date(carDetails.productionDate ?? "").toLocaleDateString(),
    },
  ];

  return (
    <div className="container mx-auto flex flex-col gap-4 items-center justify-center min-h-[calc(100vh-4rem)] p-4">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <img
              src={imageUrl}
              alt={`${carDetails.brand} ${carDetails.model}`}
              className="w-full max-w-md h-64 object-cover rounded-lg"
            />
          </div>

          <CardTitle className="text-3xl font-bold text-center">
            {carDetails?.brand} {carDetails?.model}
          </CardTitle>
          <CardDescription className="text-center">
            Below you can find information about the car.
          </CardDescription>
        </CardHeader>

        <Separator />

        <CardContent>
          <ScrollArea className="h-full min-h-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {carSpecs.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        {spec.label}
                      </p>
                      <p className="font-semibold">{spec.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>

        <Separator />

        <CardFooter className="flex justify-center italic">
          {carImage ? (
            <p className="text-xs text-muted-foreground text-center">
              {carImage.attribution}
            </p>
          ) : (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ImageOff className="h-3 w-3" />
              <p>No image available from Wikimedia Commons</p>
            </div>
          )}
        </CardFooter>
      </Card>

      <div className="md:hidden">
        <ScrollToTopButton />
      </div>
    </div>
  );
};
