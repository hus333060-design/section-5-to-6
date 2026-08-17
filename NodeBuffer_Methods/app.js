// 1.Buffer.toString() :- it is used to convert stored bytes in a buffer into string.
import {Buffer} from "buffer";

// const buffer=Buffer.from("Hello");
// console.log(buffer); // <Buffer 48 65 6c 6c 6f>  These are hexa value
// console.log(buffer.toString()); // Hello

// => You can specify the encoding

// console.log(buffer.toString("utf8"));
// // Hello
// console.log(buffer.toString("hex"));
// // 48656c6c6f
// console.log(buffer.toString("base64"));
// // SGVsbG8=

// => You can also encoding with the position

// console.log(buffer.toString("utf8",0,3)); // Hel 
// 0 - include
// 3- Excluded

// 2.Buffer.write() :- write() puts string data INTO a Buffe
// Syntax :- buffer.write(string, offset, length, encoding)
// import {Buffer} from "buffer";
// const buffer = Buffer.alloc(10);
// buffer.write("Hello", 0, 5, "utf8");
// console.log(buffer.toString()); // Hello

// // Note:- write() returns the number of bytes written

// const buffer = Buffer.alloc(10);
// const result = buffer.write("Hello");
// console.log(result);
// // 5

// 3. Buffer.toJSON():- it converts a Buffer into a JSON-friendly object.

// const buffer = Buffer.from("Hello");
// console.log(buffer.toJSON());  // { type: 'Buffer', data: [ 72, 101, 108, 108, 111 ] }

// 4 slice() or subarray :- Both works same.
// it used create a new view that refers to a portion of a orginal buffer.
// const buffer = Buffer.from("Hello World");
// const part = buffer.slice(0, 5);
// console.log(part.toString()); // Hello

// Why nodejs is refused to slice metode:- it shares the same memory of arraybuffer. meand it does not copy the bytes. it uses uses same orginal arrayBuffer, therefore we recommed to use of subarray() method
// const buffer = Buffer.from("Hello");
// const part = buffer.slice(0, 2);
// part[0] = 74; // ASCII of J
// console.log(part.toString()); // Jello? 
// console.log(buffer.toString()); // Jello? 

// 5.Buffer.copy():- copy() is used to copy bytes from one Buffer to another Buffer.
// Syntax :- source.copy(target, targetStart, sourceStart, sourceEnd)
// const source = Buffer.from("Hello");
// const target = Buffer.alloc(5);
// // source.copy(target);
// // console.log(target.toString()); // Hello
// source.copy(target, 0, 2, 5); 
// console.log(target.toString()); // llo

// 6.Buffer.includes():- includes() checks whether a Buffer contains a particular value/string. return value in boolean.
// Syntax:- buffer.includes(value, byteOffset, encoding)
// const buffer = Buffer.from("Hello World");
// // console.log(buffer.includes("World")); // true
// // console.log(buffer.includes("xyz")); // false
// // console.log(buffer.includes(72)); // check also with bytes H= 72
// console.log(buffer.includes("World", 7, "utf8"));  // false

// 7. Buffer,fill() :- It fills the whole buffer to argument value.
// const buffer =Buffer.alloc(4);
// console.log(buffer.fill(10));

// improtant properties:-
Important Buffer Properties

// 1. length
//    Returns buffer size in bytes.

// const buffer = Buffer.from("Hello");
// console.log(buffer.length);

// 2. buffer
//    Returns underlying ArrayBuffer.

// const buffer = Buffer.from("ABC");
// console.log(buffer.buffer);

// 3. byteOffset
//    Returns starting offset inside underlying memory.

// console.log(buffer.byteOffset);

// 4. Buffer.poolSize
//    Returns internal buffer pool size.

// console.log(Buffer.poolSize);