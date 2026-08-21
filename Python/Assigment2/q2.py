class Vehicle:
    def __init__(self):
        self._max_speed = 0
        self._mileage = 0

    # Setter functions
    def set_max_speed(self, speed):
        self._max_speed = speed
        
    def set_mileage(self, mileage):
        self._mileage = mileage

    # Getter functions
    def get_max_speed(self):
        return self._max_speed
        
    def get_mileage(self):
        return self._mileage

class Bus(Vehicle):
    pass

school_bus = Bus()
school_bus.set_max_speed(80)
school_bus.set_mileage(12)
print(f"Bus Speed: {school_bus.get_max_speed()}, Mileage: {school_bus.get_mileage()}")