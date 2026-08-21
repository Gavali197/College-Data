class BankSystem:
    def __init__(self):
        self.accounts = {}

    def create_account(self, account_number, name):
        if account_number not in self.accounts:
            self.accounts[account_number] = BankAccount(account_number, name)
            print(f"Account {account_number} created successfully.")
        else:
            print("Account already exists.")

    def delete_account(self, account_number):
        if account_number in self.accounts:
            del self.accounts[account_number]
            print(f"Account {account_number} deleted successfully.")
        else:
            print("Account not found.")

class BankAccount:
    def __init__(self, account_number, name):
        self.account_number = account_number
        self.name = name
        # Encapsulation: Private variable
        self.__balance = 0.0 

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            print(f"Deposited {amount}. New Balance: {self.__balance}")

    def credit(self, amount):
        # Treating credit as adding funds, similar to deposit
        self.deposit(amount)
        
    def get_balance(self):
        return self.__balance

class SavingsAccount(BankAccount):
    def apply_interest(self):
        interest = self.get_balance() * 0.04
        self.deposit(interest)
        print("Interest applied.")

# Execution
bank = BankSystem()
bank.create_account("1001", "Hemant")
bank.accounts["1001"].deposit(500)
bank.accounts["1001"].credit(200)
bank.delete_account("1001")