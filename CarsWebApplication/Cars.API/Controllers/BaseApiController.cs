using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Cars.API.Controllers {
    [ApiController]
    [Route("api/[controller]")]
    public class BaseApiController : ControllerBase {
        private IMediator? _mediator;

        // jeśli mediator jest null, to go zainicjalizuj
        protected IMediator Mediator => _mediator ??= HttpContext.RequestServices.GetService<IMediator>();
    }
}
