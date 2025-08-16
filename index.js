// 1- write a program that allow to user enter number then print it
/* 
var x = + window.prompt("Please Enter a Number");
console.log(x); 
*/


// 2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no

/* 
var x = + window.prompt("Please Enter a Number");
if (x %3==0 && x %4==0){
    console.log("Yes");
}
else{
        console.log("No");

}
*/


// 3- Write a program that allows the user to insert 2 integers then print the max
/* 
var x = + window.prompt("Please Enter First Number");
var y = + window.prompt("Please Enter second Number");
if(x>y){
        console.log(x + " is the Max");

}
else if (x<y){
            console.log(y + " is the Max");

}
*/


// 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.
/*
var x = + window.prompt("Please Enter a Number");
if (x<0){
    console.log("negative");
}
else{
        console.log("positive");

}
*/



// 5- Write a program that take 3 integers from user then print the max element and the min element.
 /* 
 var num1 = + window.prompt("Please Enter First Number");
 var num2 = + window.prompt("Please Enter second Number");
 var num3 = + window.prompt("Please Enter third Number");
 var maxNum=num1;
 var minNum= num1;

 if(num2 > num1){
    maxNum=num2;
    }
  
  if (num3 > num1){
    maxNum=num3;}
   

 if(num2 < num1){
    minNum=num2;
    }
  
  if (num3 < num1){
    minNum=num3;}
  

  console.log("Max element " + maxNum + "\n" + "Min element " + minNum); 
  */


//   6- Write a program that allows the user to insert integer number then check If a number is oven or odd
/* 
var x = + window.prompt("Please Enter a Number");
if(x%2== 0){
    console.log("even");
}
else {
    console.log("odd");
} 
*/


// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

/*
var x =  window.prompt("Please Enter a character");

if(x=="a" || x=="e"|| x=="i"||x=="o"||x=="u"){
 console.log("vowel");
}
    else console.log("Consonant");
*/



// 9- Write a program that allows user to insert integer then print all numbers between 1 to that’s number

/* 
var x = + window.prompt("Please Enter a number");
for(var i =1; i<= x ; i++){
    console.log(i);
}
*/ 

// 10- Write a program that allows user to insert integer then print a multiplication table up to 12.
/*
var x = + window.prompt("Please Enter a number");
for (var i = 1; i<= 12 ; i++){
    var result = i * x;
    console.log(result);

}
*/


// 11- Write a program that allows to user to insert number then print all even numbers between 1 to this number
/*
var x = + window.prompt("Please Enter a number");
for(var i = 2 ; i<= x; i+=2){
    console.log(i);
}
*/

// 12- Write a program that take two integers then print the power
/*
var x = + window.prompt("Please Enter first number");
var y = + window.prompt("Please Enter second number");
var result = x**y;
console.log(result);
*/


// 12- Write a program to enter marks of five subjects and calculate total, average and percentage.
/*
var sub1 = + window.prompt("Please Enter mark of subject 1 ");
var sub2 = + window.prompt("Please Enter mark of subject 2 ");
var sub3 = + window.prompt("Please Enter mark of subject 3 ");
var sub4 = + window.prompt("Please Enter mark of subject 4 ");
var sub5 = + window.prompt("Please Enter mark of subject 5 ");
var total = sub1+sub2+sub3+sub4+sub5;
var averagge= total / 5;
var perscen = (total / 500) *100;
console.log("Total marks =" + total + "\n" + "Average marks = " + averagge + "\n" + "percentage =" + perscen + " %" );
*/


// 13-Write a program to input month number and print number of days in that month.
/*
var monthNum = + window.prompt("Please Enter month number");
switch(monthNum){
case (1): console.log ("Days in Month: 31");
break;
case (2): console.log ("Days in Month: 28");
break;
case (3): console.log ("Days in Month:31");
break;
case (4): console.log ("Days in Month: 30");
break;
case (5): console.log ("Days in Month: 31");
break;
case (6): console.log ("Days in Month: 30");
break;
case (7): console.log ("Days in Month: 31");
break;
case (8): console.log ("Days in Month: 31");
break;
case (9): console.log ("Days in Month: 30");
break;
case (10): console.log ("Days in Month: 31");
break;
case (11): console.log ("Days in Month: 30");
break;
case (12): console.log ("Days in Month: 31");
break;
default: console.log ("Please inter valid number");
}
*/


// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
/*
var Physics = + window.prompt("Please Enter mark of Physics  ");
var Chemistry = + window.prompt("Please Enter mark of Chemistry");
var Biology = + window.prompt("Please Enter mark of Biology");
var Mathematics = + window.prompt("Please Enter mark of Mathematics ");
var Computer = + window.prompt("Please Enter mark of Computer");
var total=Physics+Chemistry+Biology+Mathematics+Computer;
var perseentage = (total/500)*100;
if (perseentage>=90){
console.log(perseentage +"%" + " Grade A");
}
else if (perseentage>=80 && perseentage<90){
    console.log(perseentage +"%" + " Grade B");
}
else if (perseentage>=70 && perseentage<80){
    console.log(perseentage +"%" + " Grade A");
}
else if (perseentage>=60 && perseentage<70){ 
    console.log(perseentage +"%" + " Grade c");
}
else if (perseentage>=40 && perseentage<60){ 
    console.log(perseentage +"%" + " Grade D");
}
else if (perseentage<40){ 
    console.log(perseentage +"%" + " Grade F");
}
    else console.log("please enter correct number");
*/


// 15- Write a program to print total number of days in month
/*
var monthNum = + window.prompt("Please Enter month");
switch(monthNum){
case (1): console.log ("Days in Month: 31");
break;
case (2): console.log ("Days in Month: 28");
break;
case (3): console.log ("Days in Month:31");
break;
case (4): console.log ("Days in Month: 30");
break;
case (5): console.log ("Days in Month: 31");
break;
case (6): console.log ("Days in Month: 30");
break;
case (7): console.log ("Days in Month: 31");
break;
case (8): console.log ("Days in Month: 31");
break;
case (9): console.log ("Days in Month: 30");
break;
case (10): console.log ("Days in Month: 31");
break;
case (11): console.log ("Days in Month: 30");
break;
case (12): console.log ("Days in Month: 31");
break;
default: console.log ("Please inter valid number");
}
*/

// 16- Write a program to check whether an alphabet is vowel or consonant
/*
var x =  window.prompt("Please Enter a character");
switch(x){
    case "a": 
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("vowel");
    break;

    default:
           console.log("Consonant");
}
*/


// 17- Write a program to find maximum between two numbers
/*
var x = + window.prompt("Please Enter First Number");
var y = + window.prompt("Please Enter second Number");

switch(true){
    case (x>y): console.log("max number is " + x);
    break;
    case (x<y): console.log("max number is " + y);
    break;
    default: console.log ("two number is the same, please enter different numbers");
}
*/

// 18- Write a program to check whether a number is even or odd
/*
var x = + window.prompt("Please Enter  Number");
switch(true){
    case(x%2==0): console.log("even")
    break;
    default: console.log("odd");
}
*/


// 19- Write a program to check whether a number is positive or negative or zero
/*
var x = + window.prompt("Please Enter  Number");
switch(true){
    case(x>0): console.log("positive")
    break;
    default: console.log("negative");
}
*/


// 20- Write a program to create Simple Calculator
/*
var x = + window.prompt("Please Enter First Number");
var y = + window.prompt("Please Enter second Number");
var operation= window.prompt ("choose what the operation do you want (+ , - , * , ** , % , /");
switch(operation){
    case ("+"): console.log(x + y);
    break;
    case ("-"): console.log(x - y);
    break;
    case ("*"): console.log(x * y);
    break;
    case ("**"): console.log(x ** y);
    break;
    case ("%"): console.log(x % y);
    break;
    case ("/"): 
    if (y != 0){
    console.log(x / y );
    break;
    }
    else console.log ("Invalid operation..  don't use zero ")
}
    */
