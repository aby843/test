let person1 = "tom";
let person2 = "tim"

const person1Age = 18
const person2Age = 19;

console.log("welcome " + person1 + " and " + person2 + " you are " + person1Age + " and " + person2Age + " years old");

const sumOfBothAge = person1Age + person2Age;
console.log("Your combined age is: " + sumOfBothAge);


let book = 30;
if(book < 30){
    console.log("not enough books");
}else if(book > 30){
    console.log("too many books");
}else if(book == 30){
    console.log("great you can now enter your class");
}
else{
    console.log("wrong input, please enter a number");
};

let totalPrice = 50;
if(totalPrice >= 100){
console.log("your purchase is above 100$, you now have a 30percent dicount, You will pay " + (totalPrice / 100) *30 + "$");
 }else{
    let amountNeeded = 100 - totalPrice
    console.log("Spend $" + amountNeeded + " more to get a 30% discount!");
}

let num = 12345;
let alphab = "Abcd";

if(num == 123456){
    console.log(num);
    if (alphab == "Abcd"){
    console.log(alphab);
    }
}


const age2 = 13;
let isTuesday = false;
let hasLoyaltyCard = true;

if (isTuesday == true){
    console.log("it’s Tuesday, all tickets are only $5");
}

else if(age2 < 3 ){
console.log("you're below 3 it's free");
}
else if(age2 <= 12 ){
    console.log("you're " + age2 + " you will pay $5"); 
}else if(age2 <= 17){
    console.log("you're " + age2 + " you will pay $7");
}else if (age2 <= 64){
    console.log("you're " + age2 + " you will pay $10");
}
else{
    console.log("you're " + age2 + " you will pay $6");
}

if(age2> 2 && hasLoyaltyCard){
    console.log("you have a loyalty card so you get $2 off");
}

let numb = 10;
let message;

message = numb > 0? "great": "the number is lower than zero";

const driveAge = 18;

let messages = driveAge >= 18? "you can drive" : "too young to drive";
console.log(messages);

 let counter = 0;

// while(counter < 10){
//      let mesage = "counter"
//      console.log(counter +=1);

// }

//   for(let n = 2; n <= 100; n+=2){
//   if(n == 50){
//     continue;
//   }
//    console.log(n);
//  }


 for (let i = 2; i <= 100; i++) {
  if (i % 2 === 0 && i !== 50){
    console.log(i)
  }
}

function add(num1, num2){
    console.log( num1 + num2);
}
add(2, 2);

function subtr(num1, num2){
    
    console.log(num1 - num2 );
}
subtr(2, 2);

function mult(num1, num2){
    console.log("two times is: " + num1 * num2 );
}
mult(2, 2);

function div(num1, num2){
    console.log("two divided two is: " + num1 / num2);
}
div(2, 2);



function printNum(num3, num7){
    for (i = num3; i <= num7; i++){
        console.log(i);
    }
}
printNum(3,7);

function ret(num2,num4){
let nu = num2 * num4;
return nu;
}
let nu = ret(2, 4);

function adult(age){
    if (age >= 18){
        return true;
    }
    else{
        return false;
    }
}


console.log(evenOdd(3));
function evenOdd(num){
    return num /2 === 0;

}


function txt(){
    console.log("let's go")
}

function countdown(callback){
    for(i = 3; i> 0; i--){
        console.log(i);
    }
     callback();
}
countdown(txt);



