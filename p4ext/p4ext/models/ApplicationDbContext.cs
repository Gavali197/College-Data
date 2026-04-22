using Microsoft.EntityFrameworkCore;

namespace p4ext.models
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext>options) : base(options)
        {
            
        }
    public DbSet<EmployeeLisr> EmployeeLisr { get; set; }
    }

}
