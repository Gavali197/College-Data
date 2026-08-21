bus_obj = Bus("Transit")

# Using type()
print("Class using type():", type(bus_obj))

# Using __class__ attribute
print("Class using __class__:", bus_obj.__class__.__name__)

# Using isinstance to check if it belongs to Bus
print("Is it a Bus object?", isinstance(bus_obj, Bus))