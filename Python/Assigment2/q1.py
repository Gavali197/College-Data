class Vehicle:
    def __init__(self, max_speed, mileage):
        self.max_speed = max_speed
        self.mileage = mileage

# Creating 5 objects
v1 = Vehicle(120, 15)
v2 = Vehicle(180, 10)
v3 = Vehicle(80, 25)
v4 = Vehicle(150, 12)
v5 = Vehicle(200, 8)

print(f"Vehicle 1: Speed = {v1.max_speed}, Mileage = {v1.mileage}")