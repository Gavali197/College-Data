class Account:
    def apply_interest(self):
        print("Base Account: No interest applied.")

class LoyaltyAccount(Account):
    def apply_interest(self):
        print("Loyalty Account: Adding reward points...")
        super().apply_interest()

class FeeAccount(Account):
    def apply_interest(self):
        print("Fee Account: Deducting maintenance fees...")
        super().apply_interest()

class PremiumAccount(LoyaltyAccount, FeeAccount):
    def apply_interest(self):
        print("Premium Account Processing:")
        super().apply_interest()

premium = PremiumAccount()
premium.apply_interest()

print("\nMethod Resolution Order (MRO):")
for cls in PremiumAccount.mro():
    print(cls.__name__)