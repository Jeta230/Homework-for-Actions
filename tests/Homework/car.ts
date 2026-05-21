class Car {

    brand: string;
    model: string;
    transmissionType: string;
    fuelType: string;
    numberOfGears: number;

    constructor(
        brand: string,
        model: string,
        transmissionType: string,
        fuelType: string,
        numberOfGears: number
    ) {

        this.brand = brand;
        this.model = model;
        this.transmissionType = transmissionType;
        this.fuelType = fuelType;
        this.numberOfGears = numberOfGears;
    }
}

const car1 = new Car(
    "Toyota",
    "Aygo",
    "Automatic",
    "Petrol",
    5
);
console.log(car1.brand);
console.log(car1.model);
console.log(car1.transmissionType);
console.log(car1.fuelType);
console.log(car1.numberOfGears);

car1.model = "Corolla";
car1.fuelType = "Diesel";

console.log(car1.model);
console.log(car1.fuelType);