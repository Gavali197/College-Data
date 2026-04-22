using System.ComponentModel.DataAnnotations;

namespace p4ext.models
{
    public class EmployeeLisr
    {
        [Key]
        public int Id { get; set; }
        public EmpCategory category { get; set; }

        public int salary { get; set; }

    }
}
