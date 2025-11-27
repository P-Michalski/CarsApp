using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Cars.Domain;

namespace Cars.Application {
    public class CarValidator : AbstractValidator<Car>{
        public CarValidator() {
            RuleFor(x => x.Brand).NotEmpty().WithMessage("Brand is required");
            RuleFor(x => x.Model).NotEmpty().WithMessage("Model is required");
            RuleFor(x => x.DoorsNumber).InclusiveBetween(2, 10).NotEmpty().
                WithMessage("DoorsNumber is required and must be between 2 and 10");
            RuleFor(x => x.LuggageCapacity).NotEmpty().WithMessage("LuggageCapacity is required");
            RuleFor(x => x.EngineCapacity).NotEmpty().WithMessage("EngineCapacity is required");
            RuleFor(x => x.ProductionDate).NotEmpty().WithMessage("ProductionDate cannot be in the future");
            RuleFor(x => x.CarFuelConsumption).GreaterThan(0).NotEmpty().WithMessage("CarFuelConsumption is required");
            RuleFor(x => x.FuelType).IsInEnum().WithMessage("Fuel Type is required");
            RuleFor(x => x.BodyType).IsInEnum().WithMessage("Body Type is required");
        }
    }
}
