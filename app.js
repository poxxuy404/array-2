



// let array = [4, 67, 7, 9, 'asd', 'test', true, 12]

// for (let i = 0; i < array.length; i++) {
//     if (typeof (array[i]) == 'string') {
//         console.log(i + " - " + array[i]);
//     }
// }

// let array = [23, 42, 34, 21, 23, 5, 69]

// let summ = 0;

// for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 == 0) {
//         summ = summ + array[i]
//     }
// }
// console.log(summ);

// let array = [23, 42, 34, 21, 23, 5, 69]

// let summ = 0;

// for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 == 1) {
//         summ = summ + array[i]
//     }
// }
// console.log(summ);

// let array = [23, 42, 34, 21, 23, 5, 69]

// let summ = 0;

// for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 == 0 && i % 2 == 0) {
//         summ = summ + array[i]
//     }
// }
// console.log(summ);

// let array = [23, 42, 34, 21, 23, 5, 69]

// let summ = 0;

// for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 == 0 && i % 2 == 1) {
//         summ = summ + array[i]
//     }
// }
// console.log(summ);

// let array = [23, 42, 34, 21, 23, 5, 69]

// let summ1 = 0;
// let summ2 = 0;

// for (let i = 0; i < array.length; i++) {
//     if (i % 2 == 0 && array[i] % 2 == 1) {
//         summ1 = summ1 + array[i]
//     }
//     if (array[i] % 2 == 1) {
//         summ2 = summ2 + array[i]
//     }
// }
// console.log(summ2 - summ1);

// let array = [23, 42, 34, 21, 23, 5]

// let summ = 0
// for (let i = 0; i < array.length; i++) {
//     if (i < array.length / 2) {
//         summ += array[i]
//     } else {
//         summ -= array[i]
//     }
// }
// console.log(summ);

// let array = [23, 42, 34, 3, 20, 23, 5]

// let summ = 0
// let mid = array[Math.floor(array.length / 2)]

// for (let i = 0; i < array.length; i++) {
//     summ += array[i]
// }
// console.log((summ - mid) / mid);



// Array 2


// let arr = [2, 4, 'salom', 5, 7]
// console.log(arr);

// push - massivni orqasidan yangi element qoshadi
// arr.push('test', 32, 123)
// console.log(arr);

// pop - massivni oxirgi elementini o'chirib o'ziga saqlaydi
// let pop = arr.pop()
// console.log(arr);
// console.log(pop);

// unshift - boshidan element qoshib beradi
// arr.unshift(1, 2)
// console.log(arr);

// shift - boshidagi elementni o'chirib o'zida saqlaydi
// let shift = arr.shift()
// console.log(shift);
// console.log(arr);

// reverse - massivni teskari qiladi
// arr.reverse()
// console.log(arr);

// concat - ikkita massivni birlashtiradi
// let arr2 = ['sd', 23, 4]
// let arr3 = arr.concat(arr2)
// console.log(arr3);

// filter - filterlash uchun ishlatiladi
// let filter = arr.filter((item) => (item > 3 && item < 6))
// console.log(filter);

// forEach - forni massiv uchun zamonaviy shakli

// arr.forEach((item, index) => {
//     console.log(item, index);
// })

// includes - ichida bor bolsa true aks xolda false
// console.log(arr.includes('salom'));

// let arr = [2, 3, 3, 2, 'sdd', 'tt']
// console.log(arr);

// join - berilgan massivni stringga aylantiradi

// let str = arr.join("-")
// console.log(str);

// split - stringni massivga aylantiradi

// let strArr = str.split('-')
// console.log(strArr);

// let str = "Daler kop gapirma"

// console.log(str.split('').reverse().join(''));
// let arr = str.toLowerCase().split(' ').reverse().join(' ').split('')
// arr.shift()
// arr.unshift("G")
// console.log(arr.join(''));

// slice - beliglangan qismni qirqib oladi

// let arr = [23, 24, 3, 242, 34, 2]
// console.log(arr.slice(1, 3));

// sort - tartiblab beardi

// let arr = [23, 24, 11, 3, 8, 242, 34, 2]

// arr.sort()
// arr.sort((a, b) => a - b)
// arr.sort((a, b) => b - a)

// console.log(arr);

// splice - ichida 3 ta qiymat berish mumkin
// 1 - qayerdan boshlash
// 2 - nechta element ochirish
// 3 - o'rniga nima qoyish


// let arr = [23, 24, 11, 3, 8, 242, 34, 2]
// console.log(arr);

// arr.splice(2, 0, '1234', 23)
// console.log(arr);

//  berilgan massivni anor donalari kabi sochib tashlaydi (...)

// let arr = [23, 24, 11, 3, 8, 242, 34, 2]

// console.log(['suv', ...arr, 'qoptog']);


 //masivni 100 dan katta 400 dan kichigini topadigan dastur tuzing

//  let arr1 = [12,54,365, 47,5 ,345,324,102,500,456]
//     let filter = arr1.filter((item) => (item > 100 && item < 400))
//     console.log(filter);

    // let arr ='yigitlar bugun dars qilmadingizlar qachon qilasizlar'
    // // berilgan stringni alifbo tartibida yangi gapga aylantirish kerak (split sport join )
    // // "bugun dars qachon qilasizlar qilmadingiz yigitlar "
    // let arr1 = arr.split(' ').sort().join(' ')
    // console.log(arr1);


// let a = [23,24,11,3,8,242,34,2]
// //berilgan massivni ichidan 10 va 30 orasidagilarni olib tashlang filter
// let filter = a.filter((item)=>(item<10 || item>30))
// console.log (filter)




//berilgan massivni eng katta  ikikchi sonini topig
//  let d = [23,24,11,3,8,242,34,2]
//     d.sort((a,b)=>b-a)
//     console.log(d[1]);


//berilgan massivni boshiddagi 2 ta elementni o'rniga 'start' oxirgi 2 tasiga 'end' qo'yilsin 
// let arr = [23, 24, 11, 3, 8, 242, 34, 2]
// arr.splice(0,2,'start')
// arr.splice(arr.length-2,2,'end')
// console.log(arr)


let arr = [23, 24, 11, 3, 8, 242, 34, 2]
//berilgan elementlarni barchasini yi'g'indisini toping
let summ = 0
arr.forEach((item)=>{
    summ += item
}) 
console.log(summ) 