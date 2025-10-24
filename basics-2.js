function area(base, height) {
    return  (base * height) / 2 ;
}
console.log(area(10,5));

const person = {
    name: "Alice",
    age: 30,
    isEmployed: true,
    hobbies: ["reading", "traveling", "coding"],
    address: {
        street: "123 Main St",
        city: "Wonderland",
        zipCode: "12345"
    }
};
console.log(person.name,"hhh");
console.log(person.age,"age");
console.log(person.isEmployed,"employed");
console.log(person.hobbies[1],person.hobbies[0],person.hobbies[2],"hobbies");
console.log(person.address,person.address.street,person.address.zipCode,"address");