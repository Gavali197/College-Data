using System;
using System.Collections.Generic;

namespace P2ext.Models;

public partial class ProductDetailed
{
    public int ProductId { get; set; }

    public string ProductName { get; set; } = null!;

    public int Category { get; set; }

    public int Price { get; set; }
}
