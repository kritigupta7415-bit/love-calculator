let a = 56.8;
//console.log(a);

//let data = Math.floor(a)
//console.log(data);.

let random = Math.floor(Math.random() * 100) + 1;

console.log(random);

let boyNames = prompt("Enter boy names separated by commas:");
let girlNames = prompt("Enter girl names separated by commas:");

let lovepercent = Math.floor(Math.random() * 100) + 1;

console.log('love Calculator:', lovepercent);

if (lovepercent > 70) {
    console.log("You are a perfect match😍!");
} 
else if (lovepercent > 40) {
    console.log("You have a good friendship!");
}

else if (lovepercent > 20) {
    console.log("You have a weak connection😢.");
}

