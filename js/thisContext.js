const person = {
    name : "chirag" ,

    greet(){
        console.log(`Hi, i am ${this.name}`);
        
    },
};

person.greet();

const greetFunction = person.greet;
greetFunction();

const boundGreet = person.greet.bind({name : "chirag"});
boundGreet();

//bind -most used, call and apply