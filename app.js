// 1. (5/10) Ismlar ro'yxatini tartibga solish
// Sizga foydalanuvchilar ismlari yozilgan massiv berilgan. Massivning oxiriga yangi ism qo'shing (push), birinchi ismni o'chiring (shift) va massivda "Ali" ismi bor-yo'qligini tekshiring (includes).
// Metodlar: push, shift, includes

// 2. (5/10) Telegram guruhidagi navbat
// Guruhga 3 ta yangi a'zo qo'shildi (unshift). Keyin oxirgi qo'shilgan a'zo guruhdan chiqib ketdi (pop). Qolgan a'zolarni vergul bilan ajratilgan bitta qator (string) ko'rinishida chiqaring.
// Metodlar: unshift, pop, join

// 3. (6/10) Qidiruv tizimi
// Mahsulotlar ro'yxati berilgan: ['Apple', 'Banana', 'Orange', 'Apple', 'Kiwi']. Foydalanuvchi "Apple" mahsulotini qidirmoqda. "Apple" birinchi va oxirgi marta nechanchi indeksda turganini aniqlang.
// Metodlar: indexOf, lastIndexOf

// 4. (6/10) Ma'lumotlarni qismlarga ajratish
// Sizda 10 ta elementdan iborat massiv bor. Undan faqat o'rtadagi 4 ta elementni ajratib olib, yangi massivga saqlang (asl massiv o'zgarmasin).
// Metodlar: slice

// 5. (7/10) URL manzillar bilan ishlash
// Foydalanuvchi kiritgan string: "toshkent-samarqand-buxoro". Ushbu stringni chiziqchalar bo'yicha bo'lib massivga o'giring. Massivning 2-elementini (at) konsolga chiqaring.
// Metodlar: split, at

// 6. (7/10) Bazalarni birlashtirish
// Ikkita turli do'kondagi mahsulotlar massivini bitta massivga birlashtiring. Hosil bo'lgan massivda "Non" mahsuloti borligini tekshiring va uning indeksini toping.
// Metodlar: concat, includes, indexOf

// 7. (8/10) "Trash" (Savat) tizimi
// Sizda mahsulotlar savatchasi bor. Foydalanuvchi 3-indeksdagi mahsulotni o'chirib, o'rniga "Monitor" va "Klaviatura" qo'shmoqchi. Bunda massivning tarkibi o'zgarishi kerak.
// Metodlar: splice

// 8. (8/10) Stringni teskari tartibda yozish
// Foydalanuvchi bitta so'z kiritadi (masalan: "Javascript"). Siz ushbu so'zning harflarini teskari tartibda chiqarishingiz kerak (Buning uchun avval massivga bo'lib, keyin birlashtirish kerak bo'ladi).
// Metodlar: split, join

// 9. (9/10) Foydalanuvchi ID boshqaruvi
// Sizda ID raqamlardan iborat massiv bor. Foydalanuvchi yangi ID kiritadi. Agar bu ID massivda bo'lsa, "Bu ID allaqachon mavjud" deb chiqaring, agar yo'q bo'lsa, uni massiv oxiriga qo'shing.
// Metodlar: includes, push

// 10. (10/10) Murakkab tahrirlash
// Sizda quyidagi massiv bor: ['Yanvar', 'Fevral', 'Mart', 'Aprel'].

// Massiv o'rtasiga "Bahor" so'zini qo'shing.

// Massivning boshidan 2 ta elementni qirqib oling va yangi massivga oling.

// Yangi massivni eskisi bilan birlashtiring.

// Oxirgi natijani string ko'rinishida chiqaring.
// Metodlar: splice, slice, concat, join

//1-si ================================================================================
// let ism = ["Husanov Muhammaddiyor"];
// function Tosearch(n) {
//   n.push("Ali");
//   n.shift();
//   return n.includes("Ali");
// }
// console.log(Tosearch(ism));


//2-si =====================================================================================
// let guruh =["TEshavoy","Boltavoy"];
// function tografika(n) {
//     n.unshift("Tesha", "Bolta", "Polat")
//     n.pop();
//     return n.join(",");
// }
// console.log(tografika(guruh));

//3-si =====================================================================================
// let mahsulot =['Apple', 'Banana', 'Orange', 'Apple', 'Kiwi'];
// function toqidirish(n) {
//     let s= n.indexOf("Apple");
//     let b=n.lastIndexOf("Apple");
//     return [s,b];
// }
// console.log(toqidirish(mahsulot));


// 4-si========================================================================
// let ismlar =["RAxmon", "Aziz","Ali","Tdemur","Bobur","Polat","Fozil","Gayrat","Qozi","Diyor"];
// function tominus(n) {
//     return n.slice(3,7);
// }
// console.log(tominus(ismlar));


//5-si ==================================================================================
// let shahar = "toshkent-samarqand-buxoro";
// function yoayrish(n) {
//     let massiv =n.split("-");
//     return massiv.at(1);
// }
// console.log(yoayrish(shahar));


//6-si ======================================================================================
// let mevalar = ["olma", "banan","non"];
// let sabzavotlar = ["sabzi", "piyoz","pishiriq"];
// function topilot(m,s) {
//     let n=m.concat(s);
//     let nnn=n.includes("non");
//     let nn= n.indexOf("non");
//     return [nn,nnn];
// }
// console.log(topilot(mevalar,sabzavotlar));


//7-si =============================================================================
// let savat = ["Olma", "Banan", "Non", "Choy", "Sut"];
// function savatniTahrirlash(n) {
//     n.splice(3, 1, "Monitor", "Klaviatura");
//     return n;
// }
// console.log(savatniTahrirlash(savat));


//8-si ==========================================================================
// let sozi = "Javascript";
// function teskariQil(s) {
//     let harflar = s.split("");
//     harflar.reverse();         
//     return harflar.join("");   
// }
// console.log(teskariQil(sozi));


//9-si ==============================================================================
// let idlar = [101, 102, 103, 104];
// function idQoshish(n, yangiId) {
//     if (n.includes(yangiId)) {
//         return "Bu ID allaqachon mavjud";
//     } else {
//         n.push(yangiId);
//         return n;
//     }
// }
// console.log(idQoshish(idlar, 105)); 
// console.log(idQoshish(idlar, 102));


//10-si ================================================================
// let oylar = ["Yanvar", "Fevral", "Mart", "Aprel"];
// function murakkabIsh(n) {
//     n.splice(2, 0, "Bahor");
//     let yangi = n.slice(0, 2);
//     let birlashgan = yangi.concat(n);
//     return birlashgan.join(", ");
// }
// console.log(murakkabIsh(oylar));


