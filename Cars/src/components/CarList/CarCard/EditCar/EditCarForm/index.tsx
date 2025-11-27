import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import { TriangleAlert } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Car } from "@/models/Car";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";

interface EditCarFormProps {
  CarId: string;
  onFormChange?: (data: Partial<Car>) => void;
  onOriginalDataLoad?: (data: Partial<Car>) => void;
  resetToOriginal?: Partial<Car> | null;
}

export const EditCarForm = ({
  CarId,
  onFormChange,
  onOriginalDataLoad,
  resetToOriginal,
}: EditCarFormProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [brand, setBrand] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [doorsNumber, setDoorsNumber] = useState<string>("");
  const [luggageCapacity, setLuggageCapacity] = useState<string>("");
  const [engineCapacity, setEngineCapacity] = useState<string>("");
  const [fuelType, setFuelType] = useState<string>("");
  const [bodyType, setBodyType] = useState<string>("");
  const [carFuelConsumption, setCarFuelConsumption] = useState<string>("");

  const CURRENT_YEAR = new Date().getFullYear();
  const MIN_YEAR = 1886;

  const isLeapYear = (year: number): boolean => {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  };

  // Oblicz maksymalną liczbę dni dla wybranego miesiąca i roku
  const maxDays = useMemo(() => {
    if (!month || !year) return 31;

    const monthNum = parseInt(month);
    const yearNum = parseInt(year);

    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (monthNum === 2 && isLeapYear(yearNum)) {
      return 29;
    }

    return daysInMonth[monthNum - 1] || 31;
  }, [month, year]);

  const handleInvalid = (fieldName: string, message: string) => {
    setFieldErrors((prev) => ({ ...prev, [fieldName]: message }));
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get<Car>(`https://localhost:7115/api/cars/${CarId}`)
      .then((response) => {
        const car = response.data;

        setBrand(car.brand);
        setModel(car.model);

        const date = new Date(car.productionDate);
        setYear(date.getFullYear().toString());
        setMonth((date.getMonth() + 1).toString());
        setDay(date.getDate().toString());

        setDoorsNumber(car.doorsNumber.toString());
        setLuggageCapacity(car.luggageCapacity.toString());
        setEngineCapacity(car.engineCapacity.toString());
        setFuelType(car.fuelType.toString());
        setBodyType(car.bodyType.toString());
        setCarFuelConsumption(car.carFuelConsumption.toString());

        const originalData = {
          brand: car.brand,
          model: car.model,
          doorsNumber: car.doorsNumber,
          luggageCapacity: car.luggageCapacity,
          engineCapacity: car.engineCapacity,
          fuelType: parseInt(car.fuelType.toString()),
          bodyType: parseInt(car.bodyType.toString()),
          carFuelConsumption: car.carFuelConsumption,
          productionDate: new Date(
            Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
          ).toISOString(),
        };

        onOriginalDataLoad?.(originalData);
        onFormChange?.(originalData);
      })
      .catch(() => {
        setError(`Error fetching car details`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [CarId]);

  // Reset dnia jeśli przekracza maksymalną wartość
  useEffect(() => {
    if (day && parseInt(day) > maxDays) {
      setDay(maxDays.toString());
    }
  }, [maxDays, day]);

  // Przekazywanie danych formularza do rodzica przy każdej zmianie
  useEffect(() => {
    if (!brand || !model || !year || !month || !day) return;

    const productionDate = new Date(
      Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day))
    ).toISOString();

    onFormChange?.({
      brand,
      model,
      doorsNumber: doorsNumber !== "" ? parseInt(doorsNumber) : undefined,
      luggageCapacity:
        luggageCapacity !== "" ? parseInt(luggageCapacity) : undefined,
      engineCapacity:
        engineCapacity !== "" ? parseInt(engineCapacity) : undefined,
      fuelType: fuelType !== "" ? parseInt(fuelType) : undefined,
      bodyType: bodyType !== "" ? parseInt(bodyType) : undefined,
      carFuelConsumption:
        carFuelConsumption !== "" ? parseFloat(carFuelConsumption) : undefined,
      productionDate,
    });
  }, [
    brand,
    model,
    year,
    month,
    day,
    doorsNumber,
    luggageCapacity,
    engineCapacity,
    fuelType,
    bodyType,
    carFuelConsumption,
    onFormChange,
  ]);

  useEffect(() => {
    if (resetToOriginal) {
      setBrand(resetToOriginal.brand ?? "");
      setModel(resetToOriginal.model ?? "");

      if (resetToOriginal.productionDate) {
        const date = new Date(resetToOriginal.productionDate);
        setYear(date.getFullYear().toString());
        setMonth((date.getMonth() + 1).toString());
        setDay(date.getDate().toString());
      }

      setDoorsNumber(resetToOriginal.doorsNumber?.toString() ?? "");
      setLuggageCapacity(resetToOriginal.luggageCapacity?.toString() ?? "");
      setEngineCapacity(resetToOriginal.engineCapacity?.toString() ?? "");
      setFuelType(resetToOriginal.fuelType?.toString() ?? "");
      setBodyType(resetToOriginal.bodyType?.toString() ?? "");
      setCarFuelConsumption(
        resetToOriginal.carFuelConsumption?.toString() ?? ""
      );

      // Wyczyść błędy walidacji
      setFieldErrors({});
    }
  }, [resetToOriginal]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="p-4 pt-0">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Basic Car Information</FieldLegend>
            <FieldDescription>
              Update the basic details of the car such as brand and model.
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="brand">Brand</FieldLabel>
                <Input
                  id="brand"
                  type="text"
                  placeholder="Car Brand"
                  required
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.brand;
                      return newErrors;
                    });
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid("brand", "Brand is required");
                  }}
                  className={fieldErrors.brand ? "border-red-500" : ""}
                  onKeyDown={(e) => {
                    if (e.key === " ") {
                      e.stopPropagation();
                    }
                  }}
                />
                {fieldErrors.brand && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.brand}
                    </p>
                  </div>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="model">Model</FieldLabel>
                <Input
                  id="model"
                  type="text"
                  placeholder="Car Model"
                  required
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.model;
                      return newErrors;
                    });
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid("model", "Model is required");
                  }}
                  className={fieldErrors.model ? "border-red-500" : ""}
                  onKeyDown={(e) => {
                    if (e.key === " ") {
                      e.stopPropagation();
                    }
                  }}
                />
                {fieldErrors.model && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.model}
                    </p>
                  </div>
                )}
              </Field>
            </FieldGroup>
            <FieldSeparator />
            <FieldGroup className="gap-4">
              <FieldLabel htmlFor="productionDate">Production Date</FieldLabel>

              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="productionYear">Year</FieldLabel>
                  <Select value={year} onValueChange={setYear} required>
                    <SelectTrigger id="productionYear">
                      <SelectValue placeholder="YYYY" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from(
                        { length: CURRENT_YEAR - MIN_YEAR + 1 },
                        (_, i) => MIN_YEAR + i // Od najstarszych do najnowszych
                      )
                        .reverse() // ✅ Odwróć aby najnowsze były na górze
                        .map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="productionMonth">Month</FieldLabel>
                  <Select value={month} onValueChange={setMonth} required>
                    <SelectTrigger id="productionMonth">
                      <SelectValue placeholder="MM" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(
                        (month) => (
                          <SelectItem key={month} value={month.toString()}>
                            {month.toString().padStart(2, "0")}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="productionDay">Day</FieldLabel>
                  <Select value={day} onValueChange={setDay} required>
                    <SelectTrigger id="productionDay">
                      <SelectValue placeholder="DD" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: maxDays }, (_, i) => i + 1).map(
                        (day) => (
                          <SelectItem key={day} value={day.toString()}>
                            {day.toString().padStart(2, "0")}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </FieldGroup>
            <FieldSeparator />
          </FieldSet>

          <FieldSet>
            <FieldLegend>Additional Information</FieldLegend>
            <FieldDescription>
              Update additional details of the car.
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="bodyType">Body Type</FieldLabel>
                <Select value={bodyType} onValueChange={setBodyType} required>
                  <SelectTrigger id="bodyType">
                    <SelectValue placeholder="Select Body Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Sedan</SelectItem>
                    <SelectItem value="1">Hatchback</SelectItem>
                    <SelectItem value="2">SUV</SelectItem>
                    <SelectItem value="3">Kombi</SelectItem>
                    <SelectItem value="4">Roadster</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="doorsNumber">Number of Doors</FieldLabel>
                <Input
                  id="doorsNumber"
                  value={doorsNumber}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "" || /^\d+$/.test(value)) {
                      setDoorsNumber(value);
                    }
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.doorsNumber;
                      return newErrors;
                    });
                  }}
                  onKeyDown={(e) => {
                    if ([".", ",", "e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid(
                      "doorsNumber",
                      "Number of doors must be between 2 and 10"
                    );
                  }}
                  className={fieldErrors.doorsNumber ? "border-red-500" : ""}
                  type="number"
                  min={2}
                  max={10}
                  required
                />
                {fieldErrors.doorsNumber && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.doorsNumber}
                    </p>
                  </div>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="luggageCapacity">
                  Luggage Capacity (liters)
                </FieldLabel>
                <Input
                  id="luggageCapacity"
                  value={luggageCapacity}
                  onKeyDown={(e) => {
                    if ([".", ",", "e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  type="number"
                  min={0}
                  required
                  onChange={(e) => {
                    setLuggageCapacity(e.target.value);
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.luggageCapacity;
                      return newErrors;
                    });
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid(
                      "luggageCapacity",
                      "Luggage capacity is required"
                    );
                  }}
                  className={
                    fieldErrors.luggageCapacity ? "border-red-500" : ""
                  }
                />
                {fieldErrors.luggageCapacity && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.luggageCapacity}
                    </p>
                  </div>
                )}
              </Field>

              <FieldSeparator />

              <Field>
                <FieldLabel htmlFor="fuelType">Fuel Type</FieldLabel>
                <Select value={fuelType} onValueChange={setFuelType} required>
                  <SelectTrigger id="fuelType">
                    <SelectValue placeholder="Select Fuel Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Petrol</SelectItem>
                    <SelectItem value="1">Hybrid</SelectItem>
                    <SelectItem value="2">Diesel</SelectItem>
                    <SelectItem value="3">LPG</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="engineCapacity">
                  Engine Capacity (cc)
                </FieldLabel>
                <Input
                  id="engineCapacity"
                  value={engineCapacity}
                  type="number"
                  min={0}
                  onKeyDown={(e) => {
                    if ([".", ",", "e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  required
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "" || /^\d+$/.test(value)) {
                      setEngineCapacity(value);
                    }
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.engineCapacity;
                      return newErrors;
                    });
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid(
                      "engineCapacity",
                      "Engine capacity is required"
                    );
                  }}
                  className={fieldErrors.engineCapacity ? "border-red-500" : ""}
                />
                {fieldErrors.engineCapacity && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.engineCapacity}
                    </p>
                  </div>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="carFuelConsumption">
                  Fuel Consumption
                </FieldLabel>
                <Input
                  id="carFuelConsumption"
                  value={carFuelConsumption}
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    setCarFuelConsumption(e.target.value);
                    setFieldErrors((prev) => {
                      const newErrors = { ...prev };
                      delete newErrors.carFuelConsumption;
                      return newErrors;
                    });
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    handleInvalid(
                      "carFuelConsumption",
                      "Car fuel consumption is required"
                    );
                  }}
                  className={
                    fieldErrors.carFuelConsumption ? "border-red-500" : ""
                  }
                  type="number"
                  min={0}
                  step={0.1}
                  required
                />
                {fieldErrors.carFuelConsumption && (
                  <div className="flex items-center gap-2">
                    <TriangleAlert className="text-red-500" />
                    <p className="text-sm text-red-500 mt-1">
                      {fieldErrors.carFuelConsumption}
                    </p>
                  </div>
                )}
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
};
