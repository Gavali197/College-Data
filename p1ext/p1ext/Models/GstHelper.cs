namespace p1ext.Models
{
    public class GstHelper
    {
        public static decimal GetGSTPersentage(ProductCategory productCategory)
        {
            return productCategory switch
            {
                ProductCategory.clothing => 18,
                ProductCategory.footware => 5,
                ProductCategory.kidsware => 12,
                ProductCategory.fashion => 10,
                _ => 0
            };
        }

        public static decimal GetGst(decimal price, ProductCategory productCategory)
        {
            return price * GetGSTPersentage(productCategory) / 100;
           
        }

        public static decimal calGst(decimal price, ProductCategory productCategory)
        {
            return price + GetGst(price, productCategory);
        }

    }

}
