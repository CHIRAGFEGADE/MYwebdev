//object - for in loop

/*just copy vlaues of one object to new object*/


/*
let citiesPopulation ={
    london: 8900000,
    "new york": 8400000,
    paris:2200000,
    berlin:3500000
}

let cityNewPopulation = {};
// console.log(Object.keys(citiesPopulation));
// console.log(Object.values(citiesPopulation));



for (const city in citiesPopulation) {
    //key = values
    // just we created here new key called city (cityNewPopulation[city]) foe new object and then we insert values from old object
    cityNewPopulation[city] = citiesPopulation[city];
}

console.log(cityNewPopulation);*/

/*ques - same as above add ques is break the loop if berlinie is find */
/*
let citiesPopulation = {
    london: 8900000,
    "new york": 8400000,
    berlin: 3500000,
    paris: 2200000
}

let cityNewPopulation = {};


for (const city in citiesPopulation) {
    if (city == "berlin") {
        break;
    }
    //key = values
    
    cityNewPopulation[city] = citiesPopulation[city];
}

console.log(cityNewPopulation);
*/


// for each loop with function
/*
let teaCollection = ["earl gery", "green tea", "chai", "oolong tea"];

let availablesTeas = [];

teaCollection.forEach(function (tea) {
    if (tea === "chai") {
        return;
    }
    availablesTeas.push(tea);
});

console.log(availablesTeas);

*/

// funciotn in function

function orderTea(teaType){
    function confirmOrder(teaType){
        return `order confirmed for ${teaType}`;
    }
    return confirmOrder(teaType);
}

let orderConfrimation = orderTea("masalachai");
console.log(orderConfrimation);

