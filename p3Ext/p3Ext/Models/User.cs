using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace p3Ext.Models
{
    public class User 
    {
        [Key]
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
