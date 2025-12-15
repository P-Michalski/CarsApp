using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Cars.Domain;
using Microsoft.AspNetCore.Identity;

namespace Cars.Infrastructure {
    public class Seed {
        public static async Task SeedData(DataContext context, UserManager<AppUser> userManager) {
            if (!userManager.Users.Any()) {
                var users = new List<AppUser> {
                    new AppUser{DisplayName = "Admin", UserName = "admin", Email = "admin@test.com" },
                };

                foreach (var user in users) { 
                    await userManager.CreateAsync(user, "Pa$$w0rd");
                }
            }

            await context.SaveChangesAsync();
        }
    }
}
