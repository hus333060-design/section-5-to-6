// 1. What is an ArrayBuffer?
//
// First understand what a Buffer is:
// => A buffer is a temporary memory area used to hold data while
//    data is being transferred from one place to another.
//
// => Data is fundamentally stored/transferred as bits and bytes,
//    not as hexadecimal.
//    Hexadecimal is only a convenient way to DISPLAY those bytes.
//
// Example:
// "A" -> binary: 01000001
//      -> hex:   41
//
// ArrayBuffer:
// => An ArrayBuffer is a fixed-size block of raw binary memory
//    (bytes) used to store binary data.
//
// => It provides a fixed amount of memory, but it does not itself
//    tell us how to interpret those bytes.
//
// Example:
// const buffer = new ArrayBuffer(4);
//
// => This allocates 4 bytes of memory.
//
// Memory:
// [ 1 byte ][ 1 byte ][ 1 byte ][ 1 byte ]
//     8bit      8bit      8bit      8bit
//
// NOTE:
// => Do not think ArrayBuffer is only a Node.js concept.
//    ArrayBuffer is a standard JavaScript feature and can be used
//    in browsers as well as Node.js.


// 2. Understand ArrayBuffer in the Browser
//
// A. Write in the browser console:
//
// new ArrayBuffer()
//
// Output:
// ArrayBuffer(0)
//
// => It creates an ArrayBuffer with 0 bytes.
//
// Some important properties/features:
//
// => byteLength:
//    Tells us the current size of the ArrayBuffer in bytes.
//
// => maxByteLength:
//    Tells us the maximum size up to which the ArrayBuffer can be
//    resized, if it was created as resizable.
//
// => resizable:
//    Tells us whether the ArrayBuffer can be resized.
//
// => detached:
//    Tells us whether the ArrayBuffer's underlying memory has been
//    detached. A detached ArrayBuffer can no longer be normally used
//    to access its data.
//
//
// Example:
//
// new ArrayBuffer(4)
//
// => It allocates 4 bytes:
//
// [ 1 byte ][ 1 byte ][ 1 byte ][ 1 byte ]
//
// Initially, the bytes are zero:
//
// Binary:
// 00000000 00000000 00000000 00000000
//
// Hexadecimal representation:
//
// 00 00 00 00
//
// NOTE:
// => ArrayBuffer itself is just raw memory.
//    It does NOT automatically know that these bytes represent text.
//
//    To interpret the bytes, we use things such as:
//    - Uint8Array
//    - Uint16Array
//    - Int32Array
//    - DataView
//    - TextEncoder / TextDecoder


// 3. Important Example: Text and ArrayBuffer
//
// Suppose a text file contains:
//
// abc
//
// If we encode "abc" using UTF-8:
//
// a -> 61
// b -> 62
// c -> 63
//
// So:
//
// UTF-8:
// 61 62 63
//
// Total = 3 bytes.
//
// Therefore, if these 3 bytes are stored in an ArrayBuffer:
//
// ArrayBuffer(3)
//
// Its bytes can be:
//
// 00000000: 61 62 63
//           a  b  c
//
// NOTE:
// => ArrayBuffer(3) does NOT automatically produce 61 62 63.
//    We first have to encode the text into UTF-8 bytes and then
//    put those bytes into the ArrayBuffer.


// 4. UTF-16 Example
//
// In UTF-16, the character "a" normally takes 2 bytes:
//
// a -> 00 61   (UTF-16 Big Endian)
//
// b -> 00 62
//
// c -> 00 63
//
// Therefore:
//
// a + b + c
//
// = 00 61 00 62 00 63
//
// Total = 6 bytes.
//
// If we also include a BOM:
//
// BOM = FE FF
//
// Total:
//
// 2 bytes (BOM) + 6 bytes (characters) = 8 bytes
//
// So:
//
// ArrayBuffer(8)
//
// could contain:
//
// 00000000: FE FF 00 61
//           .  .  .  a
//
// 00000004: 00 62 00 63
//           .  b  .  c
//
// This represents UTF-16 Big Endian:
//
// FE FF = BOM
// 00 61 = a
// 00 62 = b
// 00 63 = c

// 6. Big Endian vs Little Endian
//
// Endianness tells us the ORDER in which the bytes of a multi-byte
// value are stored.
//
// For UTF-16 character "a":
//
// Unicode value of "a":
//
// 0061
//
// Big Endian:
//
// 00 61
//
// Little Endian:
//
// 61 00
//
// Therefore:
//
// Big Endian:
// 00 61 00 62 00 63
//
// Little Endian:
// 61 00 62 00 63 00
//
// NOTE:
// => UTF-16 Big Endian uses:
//    00 61 for "a"
//
// => UTF-16 Little Endian uses:
//    61 00 for "a"


// 7. Node.js and UTF-16
//
// => Node.js Buffer uses "utf16le" for its UTF-16 string encoding:
//
// Buffer.from("abc", "utf16le")
//
// The bytes are:
//
// 61 00 62 00 63 00
//
// => Node.js does not automatically add a UTF-16 BOM when using
//    "utf16le".
//
// NOTE:
// => Do not say "Node.js uses Little Endian" for everything.
//    More precisely, Node.js APIs such as Buffer's "utf16le"
//    encoding explicitly use UTF-16 Little Endian.
//
//
// IMPORTANT:
//
// UTF-8:
// "abc"
// -> 61 62 63
// -> 3 bytes
//
// UTF-16:
// "abc"
// -> 61 00 62 00 63 00   (UTF-16LE)
// -> 6 bytes
//
// With BOM:
// -> FF FE 61 00 62 00 63 00
// -> 8 bytes