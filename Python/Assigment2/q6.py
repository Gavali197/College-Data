class Grandparent:
    def trait_one(self):
        print("Has blue eyes")

class Parent(Grandparent):
    def trait_two(self):
        print("Has brown hair")

class Child(Parent):
    def trait_three(self):
        print("Is tall")

c = Child()
c.trait_one()   # Inherited from Grandparent
c.trait_two()   # Inherited from Parent
c.trait_three() # Own method