// Byte Order Mark (BOM) and Endianness
// 1. Endianness kya hoti hai?
// Suppose i have:- 0x12345678
// : It is in 4 bytes:- 12 34 56 78
// Ab question hai: memory/file mein pehle kaunsa byte rakhen?

// yaha par aata endianess concpt

// => Big Endian:-Most Significant Byte (MSB) pehle store hota hai.
// so  Big Endian:
// 12 34 56 78

// => Little Endian:-Least Significant Byte (LSB) pehle store hota hai.
// Address →   0    1    2    3
            // ↓    ↓    ↓    ↓
// Data    →   78   56   34   12
            // ↑
        //   LSB first

//  ab memory ko kaise baye kaise data store karna hai MSB ya LSB me?
// --Yha par concept aat hai-- BOM
// 2. BOM kya hota hai?
//  BOM = Byte Order Mark
// -- For UTF-16/UTF-32, the byte order (endianness)
// Example:-UTF-16 BE
// UTF-16 LE

// 3.UTF-16 mein BOM
A--- U+0041(unicode)--00 41(UTF-16)
// 1.UTF-16 Big Endian:-here we  Uses :-FE FF
// FE FF 00 41

// 2.UTF-16 Big Endian:-here we  Uses :-FF FE
// FF FE 41 00

// 4 What about UTF-8?
// UTF-8 does not have Big Endian or Little Endian variants,why?
// Because UTF-8 is a sequence of 8-bit bytes, and each byte is already a complete unit.
// ©:- C2 A9 :- 11000010 10101001
// -- if changes it the meaning of code will completely change.

// Nodejs kya smjhta hai?
// -- it only understand Little Endian if  when use encoding utf-16

