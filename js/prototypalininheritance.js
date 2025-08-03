function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log(`hello , my name is ${this.name}`);

}

Person.prototype.unfollow = function () {
    console.log(` unfollow this ${this.name} person`);

}

let chirag = new Person("chirag");
chirag.greet();
let hitesh = new Person("hitesh");
hitesh.greet();

chirag.unfollow();
hitesh.unfollow();



