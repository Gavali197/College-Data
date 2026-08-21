from abc import ABC, abstractmethod

class Account(ABC):
    @abstractmethod
    def apply_interest(self):
        pass

class LoyaltyAccount(Account):
    def apply_interest(self):
        print("Loyalty Account: Adding reward points...")
        # Cannot call super().apply_interest() directly if base is purely abstract without implementation

class FeeAccount(Account):
    def apply_interest(self):
        print("Fee Account: Deducting maintenance fees...")

class PremiumAccount(LoyaltyAccount, FeeAccount):
    def apply_interest(self):
        print("Premium Account Processing:")
        # Explicitly calling parent methods to demonstrate flow since 
        # super() chaining requires all classes in hierarchy to use super()
        LoyaltyAccount.apply_interest(self)
        FeeAccount.apply_interest(self)

premium = PremiumAccount()
premium.apply_interest()