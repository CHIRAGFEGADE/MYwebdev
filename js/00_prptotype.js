
/* Here we making a new method called trueLength with the help of 
 set a prototype */

let anotherUsername = "chaiaurcode    ";

String.prototype.trueLength = function () {
    console.log(`${this}`);
    console.log(`True Length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh".trueLength()
"chirag ".trueLength()



