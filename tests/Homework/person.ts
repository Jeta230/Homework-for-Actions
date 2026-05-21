class Person {

    firstName: string;
    lastName: string;
    age: number;
    occupation: string;

    constructor(
        firstName: string = "Marko",
        lastName: string = "Markov",
        age: number = 30,
        occupation: string = "Engineer"
    ) {

        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.occupation = occupation;
    }
}

const person1 = new Person();

console.log(
    `${person1.firstName} ${person1.lastName} is ${person1.age} years old and works as ${person1.occupation}`
);

person1.firstName = "Igor";
person1.lastName = "Stefanovski";
person1.age = 25;
person1.occupation = "QA Engineer";

console.log(
    `${person1.firstName} ${person1.lastName} is ${person1.age} years old and works as ${person1.occupation}`
);