
let student = 15;

if (student >= 18) {
    console.log("you are voter");

} else {
    console.log("u r not voter")
}




// function checkMagicalEnergy(n) {

//     if (n >= 10) {
//         console.log("magical");
//     } else {

//         console.log("happy coding");
//     }
// }
// checkMagicalEnergy(15);


// function checkMagicalEnergy(n) {
//     if (n > 10) {
//         console.log("magical");
//     } else if (n > 5) {
//         console.log("not magical");
//     } else if (n % 2 != 0) {
//         console.log("its Division");
//     } else {
//         console.log("no condition matched");
//     }
// }

// checkMagicalEnergy(3);





function print_cost(distance) {
    let cost;

    if (distance < 0) {
        cost = "invalid";
    } else if (distance <= 100) {
        cost = 5;
    } else if (distance <= 500) {
        cost = 8;
    } else if (distance <= 1000) {
        cost = 10;
    } else {
        cost = 12;
    }

    console.log(cost);
}

print_cost(-5);  // prints: invalid


// let age =65;
// if(age==16){
//   console.log("You can't");
// }else if(age>100){
//   console.log("you are very old");
// }else if(age<=0){
//   console.log("you are not born on the earth");
// }else if(age>=65){
//   console.log("Do you have a medical fitness certificate?");
// }else{
//   console.log("you can drive");
// }


//  Driving License Eligibility Checker 🚗
//  Step-by-step logic building

//  Ask user for name and age
//  let name = prompt("Enter your name:");
//  let age = parseInt(prompt("Enter your age:"));

//  Step 3: Negative or zero age check — are you a time traveler?
// if (age <= 0) {
//   console.log("Invalid input");
// }

//  Step 2: Unrealistically high age
// else if (age > 100) {
//   console.log("Invalid input");
// }

//  Step 1: Minimum age to apply for a license
// else if (age < 16) {
//   console.log("You can't drive, " + name + ".");
// }

//  Step 4: Old but experienced — ask for medical proof
// else if (age > 60) {
//   console.log("You can drive, " + name + ".");
//   console.log("Do you have a medical fitness certificate?");
// }

//  Otherwise, valid driving age
// else {
//   console.log("You can drive, " + name + ".");
// }

