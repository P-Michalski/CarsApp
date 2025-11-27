using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Cars.Domain;
using Cars.Infrastructure;

namespace Cars.Application.Cars {
    public class List {
        // zapytanie zwracajace listę obiektów typu Car
        public class Query : IRequest<Result<List<Car>>> { }

        public class Handler : IRequestHandler<Query, Result<List<Car>>> { 
            private readonly DataContext _context;
            public Handler(DataContext context) {
                _context = context;
            }

            public async Task<Result<List<Car>>> Handle(Query request, CancellationToken cancellationToken) {
                var result = await _context.Cars.ToListAsync();
                return Result<List<Car>>.Success(result);
            }
        }
    }
}
