console.log("Arithematic operators")
let x=10;
let y=3;
console.log(x+y);
console.log(x-y);
console.log(x*y);
console.log(x**y);
console.log(x/y);
console.log(x%y);
x++;
console.log(x);
x--;
console.log(x);
console.log("Comparison operator")
a=2;
b="2";
// b=3
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b);
console.log(a!=b);
console.log(a!==b);
console.log(a===b);
console.log("Assignment Operater")
c=10;
console.log(c+=5);
console.log(c-=6);
console.log(c*=10);
console.log(c/=4);
console.log(c%=6);
console.log(c=8);
console.log(c**=8);
console.log("Logical Operator")
let e=10;
let f=20;
console.log(e>5 && f>10);
console.log(e>5 || f>10);
console.log(!(e>5));

let age=18;
if(age>=18){
    console.log("you are eligible to vote");
}
else{
    console.log("not eligible");
}

let marks=80;
if(marks>=90){
    console.log("Grade:A+");
}
else if(marks>=80){
    console.log("Grade:A");
}
else if(marks>=70){
    console.log("Grade:B");
}
else{
    console.log("Grade:C");
}

let day=2;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thrusday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    default:
        console.log("Sunday");
    }

    let weather="Sunny";
    let temperature=26;

    if(weather==="Sunny"){
        if(temperature >30){
    console.log("it's a hot day");
        }
        else if (temperature>20){
            console.log("it's a warm day");
        }
        else{
            console.log("it's bit cool day");
        }
    }
    else if(weather==="rainy"){
        console.log("dont forget your umbrella");
    }
    else{
        console.log("check the weather forecast");
    }

for(let step=0; step<5; step++){
    console.log("walking");
}

let n=0;
let xy=0;
while(n<3){
    n++;
    xy+=n;
    console.log(xy);
};

let arr =[1,2,3,4,5];
arr.push(6);
console.log(arr);
arr.pop();
console.log(arr);
arr.shift();
console.log(arr);
arr.unshift(9,'jai sahesh');
console.log(arr);
arr.splice(2,0,"lemon","kiwi");
console.log(arr);

