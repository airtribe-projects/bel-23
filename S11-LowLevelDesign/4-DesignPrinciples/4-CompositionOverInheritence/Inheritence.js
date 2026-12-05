class Employee {
  constructor(name) {
    this.name = name;
  }

  clockIn() {
    console.log(`${this.name} clocked in`);
  }
  
  writeCode() {
    console.log(`${this.name} is writing code`);
  }
}


class Developer extends Employee {
  
}

// class Manager extends Developer {

class Manager extends Employee {
  reviewWork() {
    console.log(`${this.name} is reviewing work`);
  }
}


class TechLead extends Devloper {
  planSprint() {
    console.log(`${this.name} is planning the sprint`);
  }
}