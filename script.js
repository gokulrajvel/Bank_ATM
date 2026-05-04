class ATM {
    constructor() {
        this.balance = 1000000;
        this.messageEl = document.getElementById('message');
    }

    showMessage(msg) {
        this.messageEl.textContent = msg;
    }

    withdraw() {
        this.showMessage('This is a standard ATM. Use SecureATM for withdrawals.');
    }

    static getBankInfo() {
        return 'This ATM belongs to Bank of JavaScript.';
    }
}

class SecureATM extends ATM {
    constructor(pin) {
        super();
        this.correctPin = pin;
        this.pinEntered = false;
    }

    enterPin() {
        const pinInput = document.getElementById('pin-input').value;
        if (pinInput === this.correctPin) {
            this.pinEntered = true;
            this.showMessage('PIN accepted. You can now withdraw.');
        } else {
            this.showMessage('Incorrect PIN.');
        }
    }

    withdraw() {
        if (!this.pinEntered) {
            this.showMessage('Please enter your PIN first.');
            return;
        }

        const amount = parseInt(document.getElementById('amount-input').value, 10);
        if (isNaN(amount) || amount <= 0) {
            this.showMessage('Please enter a valid amount.');
            return;
        }

        if (amount > this.balance) {
            this.showMessage('Insufficient funds.');
        } else {
            this.balance -= amount;
            this.showMessage(`Successfully withdrew Rs.${amount}. New balance: Rs.${this.balance}`);
        }
    }

    showInfo() {
        document.getElementById('static-info').textContent = SecureATM.getBankInfo();
    }
}

const atm = new SecureATM('1234');
