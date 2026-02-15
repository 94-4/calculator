// let a ="Elzero web school"
let a = "Elzero web school";

let zero = a.charAt(2).toUpperCase() + a.slice(3, 6);

console.log(zero); // Zero

let h = a.charAt(13).toUpperCase().repeat(8)
console.log(h)

// console.log(a.slice(2,6).toUpperCase())


// console.log(a.indexOf("web"))
// console.log(a.slice(-5,15))

// console.log(a.substring(2,6))


// console.log(a.includes("web"))
// console.log(a.startsWith("E"))


let price =100
let discount =true  
let disccountamount =30
let country ="egypt"

if ( discount ===true) {
    price-=30
}
console.log(price)

let day =0 

switch (day) {
    case 3 :
        console.log("sunday")
        break;
        default :
        console.log("unknown")
}


let age =14 

if (age >= 18) {
    console.log("adult")

}else {
    console.log("minor")
}


let num = 7;

if (num % 2 ===0) {
    console.log("even")
}else{
    console.log("odd")
}

let myfrindes =["ahmed", "mohamed" ,"ibrahim","ahmed"]

// myfrindes.unshift( "nabil" , "ali")

// console.log(myfrindes)

// myfrindes.push("menna")
// console.log(myfrindes)

// myfrindes.shift()
// console.log(myfrindes)

// myfrindes.pop()
// console.log(myfrindes)


// console.log(myfrindes.indexOf("ahmed"))

// console.log(myfrindes.lastIndexOf("ahmed"))

// console.log(myfrindes.includes("ahmed"))

// let friend = [10 ,"sayed" ,"mohamed" ,"90" ,170,8898,33]
// console.log(friend.sort())
// console.log(friend.reverse())



// let myname =["ahmed" ," ali" ,"ibrahim" ,"yassmin"]

// console.log(myname)
// console.log(myname.slice(1,6))

// myname.splice(1,2,"manar","menna")
// console.log(myname)


// let myfriend =["ahmed" ,"sayed" ,"ali"]
// let mynewfriends =["samer" ,"sameh"]
// let schoolfriends =["haytham" ,"shady"]

// let allfriends = myfriend.concat(mynewfriends,schoolfriends)

// console.log(allfriends)

// console.log(allfriends.join())

// let arr = [10, 20, 30, 40];

// let sum = 0;   // متغير نحفظ فيه المجموع

// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
// }

// console.log(sum); // 100




// let arr = [3, 6, 9, 12, 15, 18];

// let events =[]

// for(let i =0 ;i<arr.length ; i++) {
//     if (arr[i] %2 ===0) {
//         events.push(arr[i])
//     }
// }

// console.log(events)

// let arr = [5, 10, 15, 20];

// let newArr = [];

// for (let i = 0; i < arr.length; i++) {
//   newArr.push(arr[i] * 2);
// }

// console.log(newArr);


// let arr = ["ahmed", "mona", "ali"];

// let newarray =[]

// for ( let i =0 ; i< arr.length ;i++) {
//     newarray.push(arr[i].toUpperCase())
// }
// console.log(newarray)


// let arr = [3, 7, 2, 9, 4];

// let max = Math.max(...arr);
// let min = Math.min(...arr);

// console.log("Max:", max); // 9
// console.log("Min:", min); // 2



// let arr = [1, 2, 3, 4, 5];

// console.log(arr.reverse())

// let arr = [10, 15, 20, 25, 30];


// let newarray =[]

// for ( let i =0 ; i<arr.length ;i++) {
//     if (arr[i] > 20)
//         newarray.push(arr[i])
// }

// console.log(newarray)


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newarray =[] 

for (let i =0 ; i<arr.length ; i++) {
    if ( arr[i] %2===0) {
        newarray.push(arr[i] *3)
    }
}

console.log(newarray)

let myfri =["ahmed" , "mohamed" , 1,4,"ali" ,"osama"]

for (let i =0 ; i<myfri.length ; i++) {
    if (myfri[i] === "ali") {
        break;
    }
    console.log(myfri[i])
}

console.log("#" .repeat(16))

for (let i =0 ; i<myfri.length ; i++) {
    if (typeof myfri[i] === "number") {
        continue
    }
    console.log(myfri[i])
}

// let products =["keyboard" ,"mouse" ,"pen" ,"pad" ,"moniter" ,"iphone"]
// let colors = ["red" ,"green" ,"blue"]
// let showcount =5

// document.write (`<h1> show ${showcount} products</h1>`)

// for ( let i =0 ;i<showcount ;i++) {
//     document.write(`<div>`)
//     document.write(`<h1> ${products[i]}</h1>`)
//     for (let j=0 ;j<colors.length ;j++) {
//         document.write (`<p> ${colors[j]} </p>`)
//     }
//     document.write(`</div>`)
// }
console.log("#".repeat(14))

for ( let i =1 ; i<11 ;i++) {
    console.log(i)
}

console.log("#".repeat(14))
for (let i =0 ;i <=20 ; i++) {
if (i%2===0) {
    console.log(i)
}
}
console.log("#".repeat(14))

let sum = 0
for (let i =0; i<=100 ; i++) {
    sum+=i
}
console.log(sum)

console.log("#".repeat(14))

let nu = 5

for (let i =0 ;i<=10 ; i++) {
    console.log(nu  + " X"  +  i  + "="  + ( nu * i))
}