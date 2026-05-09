let bike = true;
let car = true;
let rain = true;

if(bike && car || rain==false){
    console.log("go");
}else if(bike || car && rain){
    console.log("not go");
}
