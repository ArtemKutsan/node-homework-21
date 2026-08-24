// 1
abstract class Animal {
  abstract makeSound(): string;
}

class Dog extends Animal {
  makeSound(): string {
    return 'Bark';
  }
}

class Cat extends Animal {
  makeSound(): string {
    return 'Meow';
  }
}

const animals: Animal[] = [new Dog(), new Cat()];
animals.forEach((a) => console.log(a.makeSound()));

// 2
abstract class Shape {
  abstract calculateArea(): number;
}

abstract class ColoredShape extends Shape {
  abstract color: string;
}

class ColoredCircle extends ColoredShape {
  radius: number;
  color: string;

  constructor(radius: number, color: string) {
    super();
    this.radius = radius;
    this.color = color;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class ColoredRectangle extends ColoredShape {
  width: number;
  height: number;
  color: string;

  constructor(width: number, height: number, color: string) {
    super();
    this.width = width;
    this.height = height;
    this.color = color;
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

const shapes: ColoredShape[] = [new ColoredCircle(5, 'red'), new ColoredRectangle(4, 6, 'blue')];

shapes.forEach((s) => {
  console.log(`Area: ${s.calculateArea()}, Color: ${s.color}`);
});

// 3
abstract class Appliance {
  abstract turnOn(): void;
  abstract turnOff(): void;
}

class WashingMachine extends Appliance {
  turnOn(): void {
    console.log('Washing machine is ON');
  }
  turnOff(): void {
    console.log('Washing machine is OFF');
  }
}

class Refrigerator extends Appliance {
  turnOn(): void {
    console.log('Refrigerator is ON');
  }
  turnOff(): void {
    console.log('Refrigerator is OFF');
  }
}

const appliances: Appliance[] = [new WashingMachine(), new Refrigerator()];
appliances.forEach((a) => {
  a.turnOn();
  a.turnOff();
});

// 4
abstract class Account {
  abstract deposit(amount: number): void;
  abstract withdraw(amount: number): void;
}

class SavingsAccount extends Account {
  private balance = 0;

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ${amount}. Balance: ${this.balance}`);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log('Not enough funds');
      return;
    }
    this.balance -= amount;
    console.log(`Withdrawn ${amount}. Balance: ${this.balance}`);
  }

  addInterest(percent: number): void {
    const interest = (this.balance * percent) / 100;
    this.balance += interest;
    console.log(`Interest added: ${interest}. Balance: ${this.balance}`);
  }
}

class CheckingAccount extends Account {
  private balance = 0;
  private fee = 1;

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ${amount}. Balance: ${this.balance}`);
  }

  withdraw(amount: number): void {
    const total = amount + this.fee;
    if (total > this.balance) {
      console.log('Not enough funds (with fee)');
      return;
    }
    this.balance -= total;
    console.log(`Withdrawn ${amount} + fee ${this.fee}. Balance: ${this.balance}`);
  }
}

const savings = new SavingsAccount();
savings.deposit(100);
savings.addInterest(10);
savings.withdraw(50);

const checking = new CheckingAccount();
checking.deposit(100);
checking.withdraw(20);

// 5
namespace Task5 {
  abstract class Media {
    abstract play(): void;
  }

  class Audio extends Media {
    play(): void {
      console.log('Playing audio');
    }
  }

  class Video extends Media {
    play(): void {
      console.log('Playing video');
    }
  }

  const media: Media[] = [new Audio(), new Video()];
  media.forEach((m) => m.play());
}
