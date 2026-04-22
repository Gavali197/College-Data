using System.ComponentModel.DataAnnotations;

namespace p1ext.Models
{
    public class ProductDetailed
    {
        [Key]
        public int ProductId { get; set; }
        [Display(Name ="Product")]
        public string ProductName { get; set; }
        [Display(Name ="Category")]
        public ProductCategory category { get; set; }
        [Display(Name = "Price")]
        public int price { get; set; }
        //[Display(Name =)]
    }
}
