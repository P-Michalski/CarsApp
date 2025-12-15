using Cars.Domain;
using Cars.Infrastructure;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Cars.Application.Cars;
using Microsoft.AspNetCore.Authentication.OAuth.Claims;
using Microsoft.AspNetCore.Authorization;

namespace Cars.API.Controllers {
    public class CarsController : BaseApiController {
        private readonly IMediator _mediator;
        public CarsController(IMediator mediator) {
            _mediator = mediator;
        }

        [HttpGet] // /api/cars
        public async Task<ActionResult<List<Car>>> GetCars() {
            var result = await _mediator.Send(new List.Query());

            if (result == null) {
                return NotFound();
            }

            if (!result.IsSuccess)
                return BadRequest(result.Error);

            return result.Value;
        }

        [HttpGet("{id}")] // /api/cars/id
        public async Task<ActionResult<Car>> GetCar(Guid id) {
            var result =  await Mediator.Send(new Details.Query { Id = id });

            if (result == null || result.Value == null) {
                return NotFound();
            }

            if (!result.IsSuccess)
                return BadRequest(result.Error);

            return result.Value;
        }

        [HttpPost] // /api/cars
        public async Task<ActionResult<Car>> CreateCar(Car car) {
            var result = await Mediator.Send(new Create.Command { Car = car });

            if (result == null) {
                return BadRequest();
            }

            if (result.IsSuccess && result.Value != null) {
                return CreatedAtAction(
                    nameof(GetCar),
                    new { id = result.Value.Id },
                    result.Value
                );
            }

            return BadRequest(result.Error);
        }

        [HttpPut("{id}")] // /api/cars/id z ciałem w postaci obiektu Car
        public async Task<IActionResult> EditCar(Guid id, Car car) {
            car.Id = id;
            var result = await Mediator.Send(new Edit.Command { Car = car });

            if (result == null) {
                return NotFound();
            }

            if (!result.IsSuccess)
                return BadRequest(result.Error);

            return NoContent();
        }

        [HttpDelete("{id}")] //api/cars/id
        public async Task<IActionResult> DeleteCar(Guid id) {
            var result = await Mediator.Send(new Delete.Command { Id = id });
            
            if (result == null) {
                return NotFound();
            }

            if (!result.IsSuccess)
                return BadRequest(result.Error);

            return NoContent();
        }

    }
}
