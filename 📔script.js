
var surov = prompt("Sanani kiriting (YYYY-MM-DD formatida):".trim().toLowerCase());
var a = prompt("Nima kerak? (Year, Month, Day, Hour, Minute)").toLowerCase();


var t = new Date(surov); 
var n = new Date(); 

var b = t - n; 

if (a === "year") {
    
    var y = b / (1000 * 60 * 60 * 24 * 365.25);

    console.log("Yillar farqi: " + Math.trunc(years));
}
else if (a === "month") {
   
    var m = b / (1000 * 60 * 60 * 24 * 30.44);

    console.log("Oylar farqi: " + Math.trunc(months));
} 
else if (a === "day") {
    var d = b / (1000 * 60 * 60 * 24);

   console.log("Kunlar farqi: " + Math.trunc(d));
} 
else if (a === "hour") {
    var h = b / (1000 * 60 * 60);

    console.log("Soatlar farqi: " + Math.trunc(h));
} 
else if (a === "minute") {
    var m = b / (1000 * 60);
    
   console.log("Minutlar farqi: " + Math.trunc(m));
} 
else {
    alert("xatolik");
}
