// Node.js Buffer aur JavaScript ArrayBuffer same cheez nahi hain, although dono binary data ke saath kaam karte hain.

// Node.js Buffer kya hai? 
// Node.js ka Buffer raw binary data ko memory me store karne ke liye use hota hai.

// let's create buffer in nodejs
// const nodeBuffer=new Buffer(4);
// console.log(nodeBuffer);
// see the wrarning in console it can be harmuful so create using Buffer.alloc(), Buffer.allocUnsafe(), or Buffer.from() methods

// 1.Buffer.alloc() :- Buffer.alloc(size) fixed size ka Buffer banata hai aur usko 0 se initialize karta hai.

// import {Buffer} from "buffer";

// const nodeBuffer= Buffer.alloc(4);
// buf[0] = 65;
// buf[1] = 66;

// console.log(buf); // <Buffer 41 42 00 00 00>

// 2.Buffer.from():- Buffer.from() ka use existing data se Buffer banane ke liye hota hai.
// const buf = Buffer.from("ABC");

// console.log(buf); // <Buffer 41 42 43>

// // 3.Buffer.allocUnsafe() :- It's contains the Unsafe something is balck in lentils.
// const b = Buffer.allocUnsafe(5);  // Ye 5 bytes ka Buffer allocate karta hai, lekin us memory ko automatically 0 se initialize nahi karta.

// console.log(b);  // [ ?? ][ ?? ][ ?? ][ ?? ][ ?? ]


// Connects the buffer preexist buffer use ;- from()
// const a= new ArrayBuffer(4);

// const nodeBuffer=Buffer.from(a);
// const unit8Array= new Uint8Array(a);
// unit8Array[0]=65;
// unit8Array[1]=66;
// unit8Array[0]=67;

// console.log(nodeBuffer); // nodeBuffer is conneted to a and uint8Array is also a , produce same res= <Buffer 43 42 00 00>
// // see nodeBuffer properties is basically use Uint8Array with some extra node.js properties wtireFile and readFile() and fill() and more.
// // Example
// console.log(nodeBuffer.toString());  // CB


// see the deeply alloc vs allocUnsafe

// import {Buffer} from "buffer";
// const buffer1=Buffer.alloc(4);
// const buffer2=Buffer.allocUnsafe(4000); 

// console.log(buffer1); // it is intilaize with acc to size.
// console.log(buffer1); // dekho yaha par kuch intailize bhi still we got may value.therefor it is allocating in unsafe way. but it is unsafe with fast. so you have to fill index just after inilization.
// Egample

// import {Buffer }from "buffer";

// console.time('Buffer alloc');
// for (let i = 0; i < 10000; i++) {
//     const buf = Buffer.alloc(1024);
// }
// console.timeEnd('Buffer alloc');

// console.time('Buffer allocUnsafe');
// for (let i = 0; i < 10000; i++) {
//     const buf = Buffer.allocUnsafe(1024);
// }
// console.timeEnd('Buffer allocUnsafe');

// // outpue:-
// Buffer alloc: 23.165ms
// Buffer allocUnsafe: 6.636ms  


