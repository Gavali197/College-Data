using System.ComponentModel.DataAnnotations;

namespace p3Ext.Models
{
    public class ProductDetailed
    {
        [Key]
        public int Id { get; set; }

        [Display(Name = "Product")]
        [Required]
        public string Product { get; set; }

        [Display(Name = "Product")]
        
        public string Price { get; set; }
        [Display(Name = "Product")]
     
        public ProductCategory Category { get; set; }

    }
}
