interface Engine {
    start(): void;
}

class PetrolEngineDIP implements Engine {
    start() {
        console.log("Petrol engine started");
    }
}

class CNGEngine implements Engine {
    start() {
        console.log("CNG engine started");
    }
}

class DieselEngine implements Engine {
    start() {
        console.log("Diesel engine started");
    }
}

class CarDIP {
    private engine: Engine;

    // Passed from outside (DI: Dependency Injection)
    constructor(engine: Engine) {
        this.engine = engine;
    }

    startCar() {
        this.engine.start();
        console.log("Car started");
    }
}

let petrolEngine: Engine = new PetrolEngineDIP();
let merc: CarDIP =  new CarDIP(petrolEngine)

// High level modules should never directly depend on Low level modules rather both should use an abastraction. 
// Dependency Injection is a way to achieve Dependency Inversion Principle

