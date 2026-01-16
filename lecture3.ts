class Vehicle{
    seatingCapacity:number;
    constructor(seatingCapacity:number){
        this.seatingCapacity = seatingCapacity;

    }
    accelerate(){
        console.log("this car is runnign")
    }
}

class Toyota extends Vehicle{
    sunroof:boolean;
    
    constructor(sunroof:boolean,capacity:number){
        super(capacity);
        this.sunroof = sunroof;

    }
}

const Car1 = new Toyota(true,5);
console.log(Car1);
