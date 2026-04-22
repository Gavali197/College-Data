using Microsoft.EntityFrameworkCore;
using p3Ext.Models;

namespace p3Ext
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
            
        }
        public DbSet<User> users { get; set; }  
        public DbSet<p3Ext.Models.ProductDetailed> ProductDetailed { get; set; } = default!;
    }
}
