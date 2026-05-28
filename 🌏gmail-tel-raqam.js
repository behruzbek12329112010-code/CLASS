var user = prompt("email yoki telefon raqam kiriting").trim();

if (user.startsWith("+998")) {
    var ru = user.substring(4, 6);
    var uz = "";

    if (ru === "99" ||  ru === "77") {

        uz = "Uztelecom";
    } else if (ru === "90" || ru === "91") {
        
        uz = "Beeline";
    } else if (ru === "93" || ru === "94") {

        uz = "Ucell";
    } else if (ru === "97" || ru === "88") {

        uz = "Mobiuz";
    } else
     {
        uz = "Noma'lum🥲 ";
    }


    var com = `${user.substring(0, 4)} (${ru}) ${user.substring(6, 9)} ${user.slice(9, 11)} ${user.slice(11, 13)}`;
    console.log(`${com} - ${uz}`);


} else {
    var email = user.includes("@") ? user : user + "@gmail.uz";

    console.log(email.toLowerCase());
}
