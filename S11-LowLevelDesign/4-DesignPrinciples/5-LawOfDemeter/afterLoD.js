class Address {
    constructor(street, city) {
        this.street = street;
        this.city = city;
    }
    getCity() {
        return this.city;
    }
}

class Customer {
    constructor(name, address, currentAddress) {
        this.name = name;
        this.address = address;         // PermanentAddress
        this.currentAddress = currentAddress;
    }
    
    getAddress() {
        return this.currentAddress;
    }

    getPermanentAddress() {
        return this.address;
    }
}

// Face problems
class Order {
    constructor(customer) {
        this.customer = customer;
    }
    printShipingCity() {
        console.log(this.getAddress().city);    // Doesn't violate LoD
        
        console.log( this.customer.address.city); // Violated LoD
    }
}
