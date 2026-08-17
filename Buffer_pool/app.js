// import { Buffer } from "buffer";

// // ====================== Buffer Pool ======================

// // Buffer.poolSize
// console.log(Buffer.poolSize); // 65536 bytes ==  64 KB


// // Buffer.alloc() vs Buffer.allocUnsafe()

// const buffer1 = Buffer.alloc(4);
// const buffer2 = Buffer.allocUnsafe(4);


// console.log(buffer1.buffer);
// // ArrayBuffer with byteLength: 4
// // => Buffer.alloc() generally gets its own underlying ArrayBuffer.


// console.log(buffer2.buffer);
// // ArrayBuffer with byteLength: 65536
// // => buffer2 itself is only 4 bytes,
// //    but its underlying ArrayBuffer belongs to the Buffer Pool.


// // buffer2.buffer is the underlying ArrayBuffer.
// // buffer2 is only a view of a small portion of that ArrayBuffer.

// console.log(buffer2.byteLength); // 4
// console.log(buffer2.buffer.byteLength); // 65536


// // ----------------------------------------------------------
// // byteOffset
// // ----------------------------------------------------------

// // buffer2 may start from some offset inside the pool.

// console.log(buffer2.byteOffset);

// // Example:
// // buffer2.byteOffset = 8
// //
// // It means buffer2 uses:
// //
// // Pool ArrayBuffer
// // | 0 1 2 3 4 5 6 7 | 8 9 10 11 | ...
// //                   ^
// //                   buffer2 starts here
// //
// // So buffer2[0] actually refers to byte 8
// // of the underlying ArrayBuffer.


// // ----------------------------------------------------------
// // Creating another small Buffer
// // ----------------------------------------------------------

// buffer2[0] = 97;
// buffer2[2] = 100;


// const buffer3 = Buffer.allocUnsafe(4);

// buffer3[0] = 56;


// // buffer3 can use the SAME underlying ArrayBuffer (pool)
// // as buffer2.
// //
// // But it gets a different portion of the pool.
// //
// // Example:
// //
// // Pool ArrayBuffer
// // |--------|------------|------|
// //    ...      buffer2     buffer3
// //            4 bytes      4 bytes


// console.log(buffer2.buffer === buffer3.buffer);
// // true (when both are allocated from the same pool)


// // ----------------------------------------------------------
// // When is the Buffer Pool used?
// // ----------------------------------------------------------

// // Small Buffer.allocUnsafe() allocations can use the pool.
// //
// // If requested size is larger than half of Buffer.poolSize,
// // Node.js does NOT use the shared pool for that allocation.
// //
// // Example:
// //
// // Buffer.poolSize = 65536
// // Half = 37k appox
// //
// // 37k bytes -> can use pool
// // 50000 bytes -> gets separate ArrayBuffer
// //
// // So:
// //
// // const b = Buffer.allocUnsafe(5000);
// //
// // b.buffer.byteLength
// // -> 50000 (separate underlying ArrayBuffer)


// // ----------------------------------------------------------
// // Why Buffer Pool?
// // ----------------------------------------------------------

// // Instead of allocating a new ArrayBuffer for every small Buffer,
// // Node.js can take a small portion from the existing pool.
// //
// // This reduces repeated memory allocations
// // and makes small Buffer allocations faster.


// // Important:
// //
// // Buffer
// //   -> a view over memory
// //
// // ArrayBuffer
// //   -> underlying memory
// //
// // Buffer Pool
// //   -> pre-allocated memory used for small Buffer allocations


// Under the hood buffer.form() is also use allocUnsafe
// not all cases, some cases mein Buffer.from() internally fast/unsafe-style allocation path use kar sakta hai,
// const b = Buffer.from([1, 2, 3, 4]); // Small allocations ke liye Node.js Buffer pool ka use kar sakta hai.


// Extra information
// => we got the node:buffer one more property constants . it mainly gives the limit of buffer.
import { constants } from "node:buffer";

console.log(constants.MAX_LENGTH);  // 9007199254740991 in bits:- Maximum size of a single Buffer/Uint8Array that Node.js allow karta hai.
console.log(constants.MAX_STRING_LENGTH); // 536870888 :- ek Buffer ki maximum possible length