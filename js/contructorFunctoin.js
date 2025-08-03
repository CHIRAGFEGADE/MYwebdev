function Car(make , model){
    this.make = make;
    this.model = model;
}

let myCar = new Car("toyota","camry");
// console.log(myCar);

let myNewCar = new Car("mahindra","thar");
// console.log(myNewCar); 

/* use of this in proper */

function Tea(type){
    this.type = type
    this.describe = function () {
        return `this is a cup of ${this.type}`
    }
}

let lemonTea = new Tea("lemon Tea");
let lemonNewTea = new Tea("masala Tea");
// console.log(lemonTea.describe());
// console.log(lemonNewTea.describe());




