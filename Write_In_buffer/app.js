// 1. Read & Write using DataView
//
// DataView:
// => DataView is a constructor used to read and write different
//    types of values from/to an ArrayBuffer.
//
// => It takes an ArrayBuffer as an argument.
//
// Example:
//
// const a = new ArrayBuffer(3);
// const view = new DataView(a);
//  
// => ArrayBuffer has 3 bytes:
//
// [ 00 ][ 00 ][ 00 ]


// DataView has some important properties:
//
// => view.buffer
//    It refers to the underlying ArrayBuffer.
//
// => view.byteLength
//    It tells how many bytes this DataView can access.
//
// => view.byteOffset
//    It tells where this DataView starts inside the ArrayBuffer.
//
//
// Example:
//
// const a = new ArrayBuffer(3);
// const view = new DataView(a);
//
// view.buffer === a       // true
// view.byteLength         // 3
// view.byteOffset         // 0


// DataView prototype provides methods to READ and WRITE
// different data types.
//
// Examples:
//
// setInt8()
// setUint8()
// setInt16()
// setUint16()
// setInt32()
// setUint32()
// setFloat32()
// setFloat64()
//
// and corresponding get methods:
//
// getInt8()
// getUint8()
// getInt16()
// getUint16()
// getInt32()
// getUint32()
// getFloat32()
// getFloat64()


// 2. view.setInt8()
//
// => setInt8() writes a signed 8-bit integer into the ArrayBuffer.
//
// Syntax:
//
// view.setInt8(byteOffset, value);
//
// First argument:
// => byteOffset/index where the value should be written.
//
// Second argument:
// => value that we want to store.
//
// Example:
//
// const a = new ArrayBuffer(3);
// const view = new DataView(a);
//
// view.setInt8(1, 70);
//
// Initially:
//
// 00 00 00
//
// After:
//
// 00 46 00
//
// Why 46?
//
// 70 in decimal = 01000110 in binary
//                 = 46 in hexadecimal
//
// Therefore:
//
// 00 46 00
//
// Memory:
//
// byte 0       byte 1       byte 2
// [ 00 ]       [ 46 ]       [ 00 ]
//               ↑
//          70 is stored here
//
//
// NOTE:
// => setInt8()'s first argument is a BYTE OFFSET,
//    not an "array index" in the normal JavaScript array sense.
//
// Since Int8 occupies exactly 1 byte, offset 1 means the second byte.

// okay par :-| 00 46 00 00 | . F . .  
// par 46 ke only F kyu show f=16 hota hai
// 4 = 4
// 6 = 6
// 46(hex) = 4×16 + 6
//         = 64 + 6
//         = 70(decimal)

// -- unicod me 70 - F

// // more example :-
// const a = new ArrayBuffer(4);
// const view = new DataView(a);

// view.setInt8(0,80);
// view.setInt8(1,0b0001010);
// view.setInt8(2,0o50);
// view.setInt8(3,0X150);

// ArrayBuffer { [Uint8Contents]: <50 0a 28 50>, [byteLength]: 4 }
// 0 par 80 hai decimal me -- 0101 0000 --- 50 --  P ( 80 count par unicode of utf8)
// 1 par 00001010 hai decimal me -- 10 --- A  ( 10 unicode of utf8)
// 2 par 050 hai binary me -- 0010 1000 ---- decima-- 40 --- 28 -- (40 unicode of utf8)
// 3 par 150 hai ----  50  (unicode of utf8)

// 4.getInt8():- memory se read karta hai.
// note:- Int8 → signed 8-bit integer, yani range -128 to 127.
// console.log(view.getInt8(2)); /// 40 (decimal)

// view.setInt8(0,-1);
// console.log(a);  // 0 par ff show kar rha hai par kya ?
// -1 kya hai minus with 1 , msb is used to show - and + so rest of 7 will repreent value.
// s0, binary of 1 = 0000001 --- toggle --- 1111110 -- 1111110 + 1 --- 1111111 -- mius ka -(1)+ 1111111 = 11111111 == -1

// console.log(view.getInt8(0));  // Int8 is for signed to it will result = -1 
// console.log(view.getUint8(0));  // Int8 is for signed to it will result = 255 ,par kyu ff is also 255 , how ? ff= (15*16) +(15*1)=255

// view.setInt8(0,129);

// console.log(view.getInt8(0));  // 129 ka -127 hi aa gaya kyu? dekho 129 --  1 000 0001 -- 1(-) 111 1110 + 1 == 126 + 1 = 127 wiht -(1)= 127 .

// dekho agar range se uper ki value store kare?
// view.setUint8(0,260); 

// console.log(view.getUint8(0));  // 4 kaise ? 0001 0000 0100  dekho 0 par to 1 byte hi store hogi to ye last me 8 bits ki value hi count karga:- 0000 0100 -- 4 

// view.setInt8(0,-185); 
// console.log(view.getInt8(0));  // 71 kaise? 1011 1001 -- 1 for minus(1) --  toogle - 1000110 +1-- 1000111 = 72  and - wiht 1 is cencel. 

// ----------------------- Multi byte data in bufferarray-----------------------------------
const a= new ArrayBuffer(5);
const view= new DataView(a);

// view.setInt8(0,256);
// console.log(view.getInt8(0));  // 0 kyuki yaha par maximum could be store to 255 but you did 256 and when it converts into binary:-0001 0000 0000 -- last 8 bits == 0 bana rha hai, par hexa hoa iska = 100

// to kaise store:- use setInt16()

// view.setInt16(0,258);
// console.log(view.getInt16(0)); 
// console.log(a); // ArrayBuffer { [Uint8Contents]: <01 02 00 00 00>, [byteLength]: 5 
// 01 02 tak bytes mtkb 2 bytes le li isne kaise?
// 208== 0001 0000 0010 , fist 0001 hogya == 01 and 0000 0010= 02 in hex :- 0102 
// it is big endian why? it msb comes first .
// for little enddian 
view.setInt16(0,258,true);
console.log(view.getInt16(0)); 
console.log(a);  // change in little endian ArrayBuffer { [Uint8Contents]: <02 01 00 00 00>, [byteLength]: 5    


