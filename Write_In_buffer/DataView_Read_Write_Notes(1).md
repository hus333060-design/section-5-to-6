DataView — Read & Write

1. DataView:-DataView ka use ArrayBuffer ke raw bytes ko different data types ke form me read/write karne ke liye hota hai.

const a = new ArrayBuffer(4);
const view = new DataView(a);

ArrayBuffer:
[ 00 ][ 00 ][ 00 ][ 00 ]

Important properties:

view.buffer      // underlying ArrayBuffer
view.byteLength  // kitne bytes access kar raha
view.byteOffset  // kis byte se start ho raha

Methods:
Write: setInt8 setUint8 setInt16 setUint16 setInt32 setUint32 setFloat32 setFloat64
Read : getInt8 getUint8 getInt16 getUint16 getInt32 getUint32 getFloat32 getFloat64

set --> memory me write
get --> memory se read

2. setInt8() / getInt8()

view.setInt8(byteOffset, value);
view.getInt8(byteOffset);

Int8:

1 byte = 8 bits
signed
range = -128 to 127

Example:

const a = new ArrayBuffer(3);
const view = new DataView(a);

view.setInt8(1, 70);
console.log(view.getInt8(1)); // 70

Memory:00 46 00
Kyu?

70 decimal
= 01000110 binary
= 46 hex

byteOffset array index nahi, byte position hai.

3. Hexadecimal basics
A=10  B=11  C=12  D=13
E=14  F=15

46(hex) = 4×16 + 6 = 70(decimal)

FF(hex) = 15×16 + 15 = 255(decimal)

Character example:

'F'
Unicode = U+0046
decimal = 70
hex = 46
UTF-8 byte = 46

4. Int8 vs Uint8

Int8  --> signed   --> -128 to 127
Uint8 --> unsigned --> 0 to 255

Same bits ko different way me interpret kiya ja sakta hai:

view.setInt8(0, -1);

console.log(view.getInt8(0));  // -1
console.log(view.getUint8(0)); // 255

Memory: 11111111 = FF

Int8:11111111 --> -1

Uint8:11111111 --> 255

5. -1 and Two's Complement
Negative signed integers ke liye two's complement use hota hai.

+1      = 00000001
invert  = 11111110
+1      = 11111111

11111111 = -1 (Int8)

Important:

MSB sirf minus sign nahi hota.
Negative value ki representation two's complement se hoti hai.

6. Range se bahar value

Uint8

view.setUint8(0, 260);
console.log(view.getUint8(0)); // 4

260 = 0001 0000 0100
last 8 bits = 0000 0100 = 4

Int8:- 
view.setInt8(0, 129);
console.log(view.getInt8(0)); // -127

129 = 10000001
as signed 8-bit = -127

7. Multi-byte data

Int8 / Uint8   --> 1 byte  = 8 bits
Int16 / Uint16 --> 2 bytes = 16 bits
Int32 / Uint32 --> 4 bytes = 32 bits

8. Int16

const a = new ArrayBuffer(4);
const view = new DataView(a);

view.setInt16(0, 258);
console.log(view.getInt16(0)); // 258
258 = 0x0102

Default: DataView multi-byte methods --> Big Endian
Memory: 01 02

Little Endian: view.setInt16(0, 258, true);
Memory:02 01

9. Big Endian vs Little Endian

Big Endian
--> MSB first

Little Endian
--> LSB first

Example: 0x12345678

Big Endian:
12 34 56 78

Little Endian:
78 56 34 12

true usually means little endian in DataView multi-byte methods:

view.setInt32(0, value, true);
view.getInt32(0, true);

Write aur read ke time same endian use karna important hai.

10. Int32 — Read & Write

Int32:

4 bytes = 32 bits
signed
range = -2,147,483,648 to 2,147,483,647

Example:

const a = new ArrayBuffer(4);
const view = new DataView(a);

view.setInt32(0, 258);
console.log(view.getInt32(0)); // 258

258 ko 32-bit me:

00000000 00000000 00000001 00000010

Big Endian memory:

00 00 01 02

11. Int32 with Little Endian

const a = new ArrayBuffer(4);
const view = new DataView(a);

view.setInt32(0, 0x12345678, true);

console.log(view.getInt32(0, true));

Memory:

78 56 34 12

Big Endian:

12 34 56 78

Little Endian:

78 56 34 12

12. Int32 vs Uint32

Int32
--> signed
--> 4 bytes
--> -2,147,483,648 to 2,147,483,647

Uint32
--> unsigned
--> 4 bytes
--> 0 to 4,294,967,295

Example:

view.setUint32(0, 0xFFFFFFFF);

console.log(view.getUint32(0)); // 4294967295
console.log(view.getInt32(0));  // -1

Memory same:

FF FF FF FF

Bas interpretation different hai.

13. Most Important Concept

ArrayBuffer ke andar basically raw bytes hote hain. Memory me khud se koi Int32, Uint32, -1 etc. label nahi hota.

FF FF FF FF

getInt32()  --> signed interpretation --> -1
getUint32() --> unsigned interpretation --> 4294967295

same bits + different interpretation = different value

