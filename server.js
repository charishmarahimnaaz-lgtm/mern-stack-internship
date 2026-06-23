function display(){
return new Promise(function(resolve){
setTimeout(function(){
resolve("Data Received");
}, 2000);
});

}
async function getData(){
let result = await display();
console.log(result);
}
getData();
