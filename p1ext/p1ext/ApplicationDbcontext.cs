using Microsoft.EntityFrameworkCore;
using p1ext.Models;

namespace p1ext
{
    public class ApplicationDbcontext : DbContext
    {
        public ApplicationDbcontext(DbContextOptions<ApplicationDbcontext> options) : base(options)
        {
            
        }
        public DbSet<ProductDetailed> ProductDetailed { get; set; }
    }
}
