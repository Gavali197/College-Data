from abc import ABC, abstractmethod

# In Python, an Interface is just an Abstract Class with only abstract methods
class IInterestRate(ABC):
    @abstractmethod
    def interestRate(self):
        pass

class Account(ABC):
    @abstractmethod
    def apply_interest(self):
        pass

class PremiumAccount(Account, IInterestRate):
    def apply_interest(self):
        print("Premium Account: Applying combined logic...")
        
    def interestRate(self):
        rate = 5.5
        print(f"Premium Account Interest Rate is {rate}%")
        return rate

premium_acct = PremiumAccount()
premium_acct.interestRate()
premium_acct.apply_interest()