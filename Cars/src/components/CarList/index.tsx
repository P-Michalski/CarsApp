import { type Car } from "@/models/Car";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { CarCard } from "./CarCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Search, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/Loading";
import AnimatedContent from "@/components/AnimatedContent";
import { NoCars } from "./NoCars";
import { Error } from "@/components/Error";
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
} from "../ui/alert-dialog";

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 40, 80] as const;
const DEFAULT_ITEMS_PER_PAGE = 20;

export const CarList = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(
    DEFAULT_ITEMS_PER_PAGE
  );

  const [selectedCars, setSelectedCars] = useState<Set<string>>(new Set());
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchCars = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    axios
      .get<Car[]>("https://localhost:7115/api/cars")
      .then((response) => {
        setCars(response.data);
      })
      .catch(() => {
        setError(`Error fetching cars`);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleCarDeleted = (id: string) => {
    setCars((prevCars) => prevCars.filter((car) => car.id !== id));
    setSelectedCars((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const handleCarUpdated = (id: string, updatedData: Partial<Car>) => {
    setCars((prevCars) =>
      prevCars.map((car) => (car.id === id ? { ...car, ...updatedData } : car))
    );
  };

  const clearSelection = () => {
    setSelectedCars(new Set());
  };

  const toggleCarSelection = (id: string) => {
    setSelectedCars((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleDeleteSelected = async () => {
    setIsDeleting(true);
    const idsToDelete = Array.from(selectedCars);

    try {
      // Usuń wszystkie równolegle
      await Promise.all(
        idsToDelete.map((id) =>
          axios.delete(`https://localhost:7115/api/cars/${id}`)
        )
      );

      setCars((prevCars) =>
        prevCars.filter((car) => !selectedCars.has(car.id))
      );

      toast.success("Cars deleted successfully", {
        description: `${idsToDelete.length} car(s) have been removed.`,
      });

      clearSelection();
    } catch (error) {
      console.error("Error deleting cars:", error);
      toast.error("Failed to delete cars", {
        description: "Please try again later.",
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const availableBrands = useMemo(() => {
    const brands = Array.from(new Set(cars.map((car) => car.brand))).sort();
    return brands;
  }, [cars]);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const searchMatch =
        searchQuery === "" ||
        `${car.brand} ${car.model}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const brandMatch = selectedBrand === "all" || car.brand === selectedBrand;

      return searchMatch && brandMatch;
    });
  }, [cars, searchQuery, selectedBrand]);

  const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
  const paginatedCars = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredCars.slice(startIndex, endIndex);
  }, [filteredCars, currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedBrand, itemsPerPage]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedBrand("all");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery !== "" || selectedBrand !== "all";
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      // Pokaż wszystkie strony jeśli jest ich mało
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Zawsze pokaż pierwszą stronę
      pages.push(1);

      if (currentPage > 3) {
        pages.push("ellipsis");
      }

      // Pokaż strony wokół aktualnej
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("ellipsis");
      }

      // Zawsze pokaż ostatnią stronę
      pages.push(totalPages);
    }

    return pages;
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  if (cars.length === 0) {
    return <NoCars />;
  }

  const selectedCount = selectedCars.size;

  return (
    <div className="container mx-auto p-4 space-y-6">
      {selectedCount > 0 && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              {selectedCount} car{selectedCount !== 1 ? "s" : ""} selected
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={clearSelection}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              Clear
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete {selectedCount} car{selectedCount !== 1 ? "s" : ""}
            </Button>
          </div>
        </div>
      )}
      {/* Search Bar & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search by brand or model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Brand Filter */}
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Filter by brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {availableBrands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results count & Items per page */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>
            Showing{" "}
            {paginatedCars.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            - {Math.min(currentPage * itemsPerPage, filteredCars.length)} of{" "}
            {filteredCars.length} cars
          </span>

          <div className="flex items-center gap-4">
            {hasActiveFilters && (
              <Button
                variant="link"
                size="sm"
                onClick={clearFilters}
                className="h-auto p-0"
              >
                Clear all filters
              </Button>
            )}

            {/* Items per page selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm whitespace-nowrap">Items per page:</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => setItemsPerPage(Number(value))}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option.toString()}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Cars Grid */}
      {paginatedCars.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-lg text-muted-foreground mb-2">No cars found</p>
          <p className="text-sm text-muted-foreground mb-4">
            Try adjusting your search or filters
          </p>
          {hasActiveFilters && (
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:justify-items-stretch justify-items-center">
            {paginatedCars.map((car, index) => (
              <AnimatedContent
                key={car.id}
                distance={150}
                direction="vertical"
                reverse={false}
                duration={1.2}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={0.5}
                threshold={0}
                delay={index * 0.05}
                className="flex"
                rootMargin="1600px"
              >
                <CarCard
                  id={car.id}
                  brand={car.brand}
                  model={car.model}
                  onDelete={handleCarDeleted}
                  onUpdate={handleCarUpdated}
                  isSelected={selectedCars.has(car.id)}
                  onToggleSelect={toggleCarSelection}
                />
              </AnimatedContent>
            ))}
          </section>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={goToPrevious}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {getPageNumbers().map((page, index) => (
                    <PaginationItem key={index}>
                      {page === "ellipsis" ? (
                        <PaginationEllipsis />
                      ) : (
                        <PaginationLink
                          onClick={() => goToPage(page)}
                          isActive={currentPage === page}
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={goToNext}
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}

      {/* ✅ Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {selectedCount} car{selectedCount !== 1 ? "s" : ""}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              selected car{selectedCount !== 1 ? "s" : ""} from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSelected}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? (
                <>
                  <span className="mr-2">Deleting...</span>
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
