// Typed Array kya hota hai?
// JavaScript me Typed Array aisa object hai jo ArrayBuffer ke raw binary data ko fixed data type ke according access karta hai.
// 1. first way to create 
// const buffer = new ArrayBuffer(4);
// const view = new Uint8Array(buffer);
// view[0] = 100;
// view[1] = 200;
// console.log(view); // Uint8Array(4) [100, 200, 0, 0]

// types of typed Array:- 
// 1. Int8Array    --> signed 8-bit
// Uint8Array   --> unsigned 8-bit
// Uint8ClampedArray

// 2. Int16Array   --> signed 16-bit
// Uint16Array  --> unsigned 16-bit

// 3.Int32Array   --> signed 32-bit
// Uint32Array  --> unsigned 32-bit

// 4.Float32Array --> 32-bit floating point
// Float64Array --> 64-bit floating point

// 5.BigInt64Array
// BigUint64Array

// 2.second way to create
// you don't need to create manually buffer array there, we can simplt do:-
//  const view = new Uint8Array(4);
//  view[0]= 0xfe;
//  view[1]= 0xee;
//  view[2]= 0x3e;
//  view[3]= 0x8c;
//  console.log(view.buffer);  // ArrayBuffer { [Uint8Contents]: <fe ee 3e 8c>, [byteLength]: 4 }


// Some important properties about arraybuffer.
// 1.maxByteLength    --> maximum possible size
// const buffer = new ArrayBuffer(4, {
//     maxByteLength: 10
// });
// // => Abhi buffer 4 bytes ka hai, lekin is buffer ko maximum 10 bytes tak resize kiya ja sakta hai.
// // 2.resizable        --> size change kar sakte ho ya nahi
// buffer.resizable=true;
// buffer.resize(8);
// console.log(buffer.byteLength);    // 8
// console.log(buffer.maxByteLength); 
// // 3.detached         --> memory abhi attached hai ya nahi


// 3. Transferring Array Buffer Data from Memory to Disk and Network.
//  const a= new ArrayBuffer(8);
//  const buffer= new Uint8Array(a);

// buffer[0]=0x41;
// buffer[1]=0x4E;
// buffer[2]=0x53;
// buffer[3]=0x48;
// buffer[4]=0x55;

// console.log(a);

// // to decode it
// const decoder= new TextDecoder();
// console.log(decoder.decode(a));

// To make arratbuffter in store in second memory
import fs from "fs/promises";
const buffer= new Uint8Array(8);
buffer[0]=0x41;
buffer[1]=0x4E;
buffer[2]=0x53;
buffer[3]=0x48;
buffer[4]=0x55;

fs.writeFile("buffer_text.txt",buffer);

