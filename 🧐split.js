// let array = ["12","13","14","15", ]
// var salom = prompt(" iltimos 1 dan 20 gacha bulgan son kiriting").toLowerCase().trim();
// // var a = confirm("")
// var alik = array.includes(salom);

// if (alik == true){
//     alert("tabriklaymiz siz g'alaba qozondingiz")
// }else if (alik == false) {
//     alert("afsus siz yutqazdingiz")
// }

var ф = prompt("So'zlar yoki sonlarni bo'sh joy tashlab yoz"); 
var tartib = prompt("Tartiblash turi: 'a-z' yoki 'z-a'");

var й = ф.split(' ');

й.sort();

if (tartib === 'z-a') {
    й.reverse();
}

var natija = й.join(' ');
alert("Natija: " + natija);