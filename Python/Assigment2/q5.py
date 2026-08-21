class A:
    def process(self):
        print("Method from Class A")

class B(A):
    def process(self):
        print("Method from Class B")

class C(A):
    def process(self):
        print("Method from Class C")

class D(B, C):
    pass

obj = D()
# Due to Python's Method Resolution Order (MRO), it resolves left-to-right
# D -> B -> C -> A. So, it will call B's process() method.
obj.process() 
print("MRO:", D.__mro__)