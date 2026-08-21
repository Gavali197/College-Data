class Vehicle:
    def __init__(self, name):
        self.name = name

class Bus(Vehicle):
    def __init__(self, name):
        super().__init__(name)
        
    def seating_capacity(self, capacity=50):
        return capacity
        
    def display_capacity(self, capacity=50):
        print(f"The seating capacity of {self.name} is {self.seating_capacity(capacity)} passengers.")

city_bus = Bus("City Express")
city_bus.display_capacity() # Uses default 50
city_bus.display_capacity(60) # Overrides with 60