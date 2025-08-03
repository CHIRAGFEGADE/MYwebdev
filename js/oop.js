//inheritance
/*
class vehicle{
    constructor(make, model){
        this.make =make;
        this.model = model;

    }

    start(){
        return `${this.model} is a car from ${this.make}`
    }
}

class car extends vehicle{
    drive(){
        return `${this.make} : this is an inheritance`;
    }
}

let mycar = new car("tata","nexon");
console.log(mycar);
console.log(mycar.start());

*/

// encapsulation
/*
class BankAccount {
    #balance = 550000;
    
    deposit(amount){
        this.#balance += amount;
        return this.#balance;
    }

    getBalance(){
        return `$ ${this.#balance}`;
    }
}

let account = new BankAccount();
// console.log(account); // not showing the balance
console.log(account.getBalance());
console.log(account.deposit(10000));

*/








