let numbers = [1, 2, 3];
 
let result = numbers.map((num) => {
return num * 2;
});
 
console.log(result);

let Numbers = [20, 21, 27, 15,19];
 
let Result = Numbers.filter((Num) => {
return Num > 21;
});
console.log(Result);

let colors = ["red", "blue", "green"];
colors.splice(2,2)
console.log(colors);

let Numberss = [10, 20, 30];
let results=Numberss.slice(1,2);
console.log(results);

let fruits=["apple", "banana", "orange"];
console.log(fruits.includes("banana"));

let textt= "javascript";
console.log(textt.charAt(0));

let texts = "hello world";
console.log(texts.charCodeAt(6));
 let textss = "hello world";
    console.log(textss.indexOf("o",5));
    let textsss = "hello world";
    console.log(textsss.replace("world", "javascript"));
    let textssss = "  hello world  ";
    console.log(textssss.trim());
    let student =  {
        name:"bhavya",
        age:20,
        course:"BCA"
    };
    console.log(Object.keys(student));
    console.log(Object.values(student));
    console.log(Object.entries(student));
    console.log(student.hasOwnProperty("name"));

    let obj1={ 
        name:"bhavya"
    }
    let obj2={
        age:20
    };
    let resultt=Object.assign({},obj1,obj2);
    console.log(resultt);

    function greet() {
        console.log("Hello");
    }
        greet();
    function add(a, b) {
        return a + b;
    }
    console.log(add(5, 10));


    const addd = (a, b) => {
        return a + b;
    }
    console.log(addd(3, 10));
     
    function greet(name, callback) {
        console.log("Hello, " + name);
        callback();
    }
    function done() {
        console.log("Task completed");
    }
    greet("Bhavya",done);