export enum FuelType {
  Petrol = "Petrol",
  Hybrid = "Hybrid",
  Diesel = "Diesel",
  LPG = "LPG",
}

export const FuelTypeMap: Record<number, FuelType> = {
  0: FuelType.Petrol,
  1: FuelType.Hybrid,
  2: FuelType.Diesel,
  3: FuelType.LPG,
};

export enum BodyType {
  Sedan = "Sedan",
  Hatchback = "Hatchback",
  SUV = "SUV",
  Kombi = "Kombi",
  Roadster = "Roadster",
}

export const BodyTypeMap: Record<number, BodyType> = {
  0: BodyType.Sedan,
  1: BodyType.Hatchback,
  2: BodyType.SUV,
  3: BodyType.Kombi,
  4: BodyType.Roadster,
};

export interface Car {
  id: string;
  brand: string;
  model: string;
  doorsNumber: number;
  luggageCapacity: number;
  engineCapacity: number;
  fuelType: number;
  productionDate: string;
  carFuelConsumption: number;
  bodyType: number;
}
