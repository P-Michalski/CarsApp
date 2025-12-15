using System.ComponentModel.DataAnnotations;

namespace Cars.API {
    public class RegisterDto {
        [Required]
        [EmailAddress]
        public string Email { get; set; }
        [Required]
        public string Password { get; set; }
        [Required]
        public string DisplayName { get; set; }
        [Required]
        public string UserName { get; set; }
    }
}
