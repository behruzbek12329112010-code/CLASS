
// var berilgan = prompt(`Diqqat savol: includes ning vazifasi nima?
// ( A ) array ichidagi elementlarni bir-biriga qo'shadi
// ( B ) massiv elementini funksiyasini olib yangi array yaratadi,
// ( C ) element massivda borligini aniqlaydi `).trim().toLocaleLowerCase();

// var variantlar = [
//     "( A ) array ichidagi elementlarni bir-biriga qo'shadi",
//     "( B ) massiv elementini funksiyasini olib yangi array yaratadi",
//     "( C ) element (massiv) borligini aniqlaydi"];

// console.log(variantlar.join("\n"));

// if (berilgan === "C" || berilgan === "c") {
//     alert(" to'g'ri javob sizda  1〽 achko! bor ");
// } else {
//     alert("Xato javob. To'g'ri javob C varianti edi");
// }



// var berilgann = prompt(`Diqqat savol (find) bilan (findindex) farqi ?
//  ( A ) massivning bosh elementni olib tashlaydi, findindex massivning oxirgi elementini olib tashlaydi,
//  ( B ) find arry => elementlarni qidirishda, find index arry => element (massiv) topishda foydalanamiz
//  ( C ) find array => elementlarni funksiyalarini chaqiradi, find index yangi array => elementlarga yangi funksiya elon qiladi`).trim().toLocaleLowerCase();

// var variantlarr = [
//     "( A ) (find) massivning bosh elementni olib tashlaydi, findindex massivning oxirgi elementini olib tashlaydi",
//     "( B ) find arry => elementlarni qidirishda, find index arry => element (massiv) topishda foydalanamiz",
//     "( C ) find array => elementlarni funksiyalarini chaqiradi, find index yangi array => elementlarga yangi funksiya elon qiladi"];

// console.log(variantlarr.join("\n"));


// if (berilgann === "B" || berilgann === "b") {
//     alert(" to'g'ri javob 1〽 achko bian tabriklayman ");
// } else {
//     alert("Xato javob. To'g'ri javob B varianti edi");
// }


// var a  = prompt(`diqqat savol (map) vazifasi?
//     ( A ) katta harflarga o'tkazadi va joylashgan joyini index qaytaradi 
//     ( B ) massiv elementga yangi funcsiya yaratadi
//     ( C ) massiv (o'zgartirgich)"`).trim().toLocaleLowerCase();

// var b = [
//     " ( A ) katta harflarga o'tkazadi va joylashgan joyini index qaytaradi ",
//     " ( B ) massiv elementga yangi funcsiya yaratadi",
//     " ( C ) massiv (o'zgartirgich)"];

// console.log(b.join("\n"));

// if (a === "C" || a === "c") {
//    alert("to'g'ri javob 1〽 achko bilan tabriklayman")
// }else{
//     alert("xato to'g'ri javob C varianti edi")
// }




// var behzod = prompt(`diqqat savol: ( SHIFT ) || ( UNSHIFT ) Nima ? va o'zaro farqi farqi nimada?
//     ( A ) shift massiv bosh elementni oladi va qaytaradi, unshift massivimizning bosh sahifasiga yangi element qo'shadi
//     ( B  ) shift bu massivimizning sarlovha harfini katta harf qilib qaytaradi, unshift massivimizning bosh elementini katta xat qilib qaytaradi
//     ( C ) bilmiman(tushunmadm💢`).trim().toLocaleLowerCase();
// var begi = [
//     "( A ) shift massiv bosh elementni oladi va qaytaradi, unshift massivimizning bosh sahifasiga yangi element qo'shadi",
//     "( B  ) shift bu massivimizning sarlovha harfini katta harf qilib qaytaradi, unshift massivimizning bosh elementini katta xat qilib qaytaradi",
//     "( C ) bilmiman(tushunmadm💢))"];

// console.log(begi.join("\n"));

// if (behzod === "A" || behzod === "a") {
//     alert("to'g'ri 1〽 achko bilan tabrikliman ")
// }else{
//     alert("xato to'g'ri javob A! edi")
// }



// // function decoration
// aws()
// aws()
// function aws() {
//     console.log("hello function")

// }
// // function exitaretion
// const funksiya = function() {
//     console.log(
//         "baybay "
//     )
// }
// funksiya();
// // arrow function
// const nice = () => {
//     console.log("arrow function");
// }
// nice()
// var behruzbek = () => {
//     console.log("behruzbek");
// }
// behruzbek()
// behruzbek()
// behruzbek()
// behruzbek()


// var b = ("dkwo")
// console.log(b);

// // metoth
// console.log(Math.LN10);


// console.log(Math.round(2));


// console.log(Math.ceil(3.1)); 
// // butun bulsa bitta kub qivoradi celi

// console.log(Math.max(10,19,1));
// // ichida eng kattasini qaytaradi



// var behruz = prompt("20 mgacha bulgan raqam kiritin");
// var bek = (Math.random() *20 )

// if (behruz == bek) {
//     alert(`siz yutdingiz`)

// }else {
//     alert(`siz yutqazdingiz`)
// }
                                                                   
// console.log((Math.random() *20 ))       


// var variantlar = ["tosh", "qaychi", "qog'oz"];
// var user = prompt("(tosh, qaychi yoki qog'oz)").toLowerCase().trim();

// // Kompyuter tanlovi
// var Index = Math.floor(Math.random() * variantlar.length);
// var computerC = variantlar[Index]; // "rad" emas, "computerC" deb nomladik

// if (!variantlar.includes(user)) {
//     alert("Faqat 'tosh', 'qaychi' yoki 'qog'oz' kiriting!");
// } else {
//     alert("Kompyuter tanlovi: " + computerC); 

//     if (user === computerC) {
//         alert("Durang!");
//     } else if (
//         (user === "tosh" && computerC === "qaychi") || 
//         (user === "qaychi" && computerC === "qog'oz") || 
//         (user === "qog'oz" && computerC === "tosh")
//     ) {
//         alert("Tabriklaymiz! Siz yutdingiz! 🎉");
//     } else {
//         alert("Siz yutqazdingiz :(");
//     }
// }

var a = "+1" + Math.trunc(Math.random() * 100000000);
console.log( a);


var flame = prompt("Nechta tasodifiy raqam kerak? (100 gacha)");
var a = [];

// Promptdan kelgan qiymatni songa aylantiramiz
var count = parseInt(flame);

for (var i = 0; i < count; i++) {
    // Tasodifiy telefon raqam formatidagi sonni yaratish
    var randomNumber = "+1" + Math.trunc(Math.random() * 100000000);
    // Massivga qo'shish
    a.push(randomNumber);
}

console.log(a); 


