//---- Character → Bytes → Binary → UTF -8---------------------------  

// 1. How to see how a character is stored in HEX?
// Example file:
// aab
// => Open/select Bash terminal.
// => Run:
//    xxd fileName

// Example output:
// 00000000: 6161 62                                    aab

// 61 → 'a'
// 61 → 'a'
// 62 → 'b'

// Important:
// xxd normally shows the FILE BYTES in hexadecimal form.
// 1 byte = 2 hexadecimal digits.
// Example:
// 61(hex) = 01100001(binary)

//--------------------------------

// 2. How to see the actual bits (0s and 1s)?
// => Run:
//    xxd -b fileName
// Example:
// 00000000: 01100001 01100001 01100010                    aab
//            ↑        ↑        ↑                          ↑
//          1 byte   1 byte   1 byte                  readable text
//            a        a        b

// 01100001 → 'a'
// 01100001 → 'a'
// 01100010 → 'b'

// Why?
// 'a' → ASCII/Unicode code point U+0061
// UTF-8 encoding → 01100001
//
// 'b' → U+0062
// UTF-8 encoding → 01100010


// 00000000 → OFFSET / BYTE ADDRESS
// It tells us where this group of bytes starts in the file.

// Think of it like an array index:
// index 0 → first byte
// index 1 → second byte
// index 2 → third byte
//
// But xxd displays the offset in HEX.

// Example:
// 00000000 → starting byte
// 00000010 → hexadecimal 16th byte
//
// IMPORTANT:
// Offset is a BYTE offset, not a character index.

//--------------------------------

// 3. Hex Editor
// We can also use a HEX EDITOR extension in VS Code.
// A hex editor gives a more visual representation of the file:
//
// Hexadecimal bytes     → 61 61 62
// Binary representation → 01100001 01100001 01100010
// ASCII/Text            → aab

// When we hover over a byte, a hex editor may show
// additional information such as:
// - binary
// - decimal
// - octal
// - ASCII/Unicode interpretation
//
// This is useful for understanding what the actual BYTES
// inside a file look like.

//--------- IMPORTANT UTF-8 CONCEPT --------------------------------


// 4. Unicode vs UTF-8

// Unicode and UTF-8 are NOT the same thing.

// Unicode:
// → A standard that assigns a CODE POINT to characters.
//
// Example:
// 'A' → U+0041
// 'a' → U+0061


// UTF-8:
// → An ENCODING.
// → It tells us how a Unicode code point is converted into BYTES.

// So:
//
// Character
//    ↓
// Unicode Code Point
//    ↓
// UTF-8 Encoding
//    ↓
// 1 / 2 / 3 / 4 bytes
//    ↓
// Each byte = 8 bits

//-------------------------------- UTF-8 --------------------------------

// UTF-8 is a VARIABLE-LENGTH encoding.

// A Unicode code point can be encoded using:
//
// 1 byte
// 2 bytes
// 3 bytes
// 4 bytes
//
// depending on the value of the code point.

// IMPORTANT:
// UTF-8 does NOT mean that every Unicode character uses 8 bits.
//
// UTF-8 uses groups of 8-bit BYTES.
// A character can require 1, 2, 3 or 4 bytes.


//-------------------------------- UTF-8 1 BYTE --------------------------------

// 5. 1-byte UTF-8

// Unicode code points:
// U+0000 → U+007F
//
// These are exactly 128 possible values.
//
// UTF-8 format:
//
// 0xxxxxxx
//
// Here:
// 0 → 1 control/header bit
// xxxxxxx → 7 DATA bits
//
// Therefore:
// 7 bits can represent:
// 2^7 = 128 values
//
// Range:
// 0000000 → 1111111
// 0        → 127

// Example:
// 'a'
//
// Unicode code point:
// U+0061
//
// 0061(hex) = 97(decimal)
// 97(decimal) = 1100001(binary)
//
// Put it into 7 bits:
// 1100001
//
// Add UTF-8's leading 0:
// 01100001
//
// Therefore:
//
// 'a'
// → U+0061
// → UTF-8: 01100001
// → HEX: 61


// IMPORTANT CORRECTION:
//
// The 0 is NOT "preserved by VS Code".
//
// The leading 0 is PART OF THE UTF-8 ENCODING FORMAT.
// It tells the decoder:
//
// "This is a 1-byte UTF-8 character."


//-------------------------------- UTF-8 2 BYTES --------------------------------


// 6. 2-byte UTF-8

// Unicode code point range:
// U+0080 → U+07FF
//
// UTF-8 format:
//
// 110xxxxx 10xxxxxx
//
// First byte:
// 110xxxxx
// Second byte:
// 10xxxxxx
//
// Here:
// 110 and 10 are HEADER / PREFIX bits.
// x bits contain the actual Unicode code point data.
//
// Total DATA bits:
//
// 5 + 6 = 11 bits
//
// Therefore 2 bytes can carry:
//
// 2^11 = 2048 different code point values
//
// This is enough for:
// U+0080 → U+07FF


// IMPORTANT:
//
// The second byte starts with "10".
// This helps the decoder recognize it as a
// CONTINUATION BYTE.
//
// So:
//
// 110xxxxx → START byte
// 10xxxxxx → CONTINUATION byte


//-------------------------------- EXAMPLE © --------------------------------


// Example:
// ©
//
// Unicode:
// U+00A9
//
// A9(hex)
// = A × 16¹ + 9 × 16⁰
// = 10 × 16 + 9
// = 160 + 9
// = 169(decimal)
// U+00A9 = 169(decimal)
//
// Binary:
//
// 169 = 10101001
//
// But we need 11 DATA bits:
//
// 00010101001
// ↑↑
// padding zeros
//
// UTF-8 format:
//
// 110xxxxx 10xxxxxx
//
// Put the 11 data bits:
//
// 00010 101001
//  ↓      ↓
//  first  second
//
// First byte:
// 110 + 00010
// = 11000010
//
// Second byte:
// 10 + 101001
// = 10101001
//
// Therefore:
//
// ©
// → U+00A9
// → UTF-8:
//   11000010 10101001
//
// HEX:
//   C2 A9


// IMPORTANT CORRECTION:
//
// The "110" and "10" bits are NOT used by VS Code.
//
// They are part of the UTF-8 encoding format.
// The decoder uses them to understand:
// - where a character starts
// - whether a byte is a continuation byte
//
// DATA bits:
// 00010 + 101001
//
// = 00010101001
//
// So UTF-8 uses:
// 11 DATA bits
// 3 HEADER bits in first byte
// 2 HEADER bits in second byte
//
// Total:
// 11 data bits + 5 header bits = 16 bits
// = 2 bytes


//-------------------------------- UTF-8 3 BYTES --------------------------------


// 7. 3-byte UTF-8

// Unicode code point range:
// U+0800 → U+FFFF
//
// UTF-8 format:
//
// 1110xxxx 10xxxxxx 10xxxxxx
//
// DATA bits:
//
// 4 + 6 + 6
// = 16 DATA bits
//
// Therefore:
//
// 3 bytes → 16 data bits


// Example:
// €
// Unicode:
// U+20AC
// Hex:
// 20AC
//
// Binary:
// 0010 0000 1010 1100
//
// 16 DATA bits:
// 0010000010101100
//
// Split according to UTF-8:
//
// 0010 | 000010 | 101100
//
// First byte:
// 1110 + 0010
// = 11100010
//
// Second byte:
// 10 + 000010
// = 10000010
//
// Third byte:
// 10 + 101100
// = 10101100
//
// Therefore:
//
// €
// → U+20AC
// → UTF-8:
//   11100010 10000010 10101100
//
// HEX:
//   E2 82 AC


//-------------------------------- IMPORTANT --------------------------------


// Example of a character requiring 3 bytes:
//
// €
// → E2 82 AC
//
// Therefore if we run:
//
// xxd fileName
//
// we can see:
//
// e2 82 ac


//-------------------------------- UTF-8 4 BYTES --------------------------------


// 8. 4-byte UTF-8

// Unicode code point range:
// U+10000 → U+10FFFF
//
// UTF-8 format:
//
// 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
//
// DATA bits:
//
// 3 + 6 + 6 + 6
// = 21 DATA bits
//
// Therefore:
//
// 4 bytes → 21 data bits


// Example:
// 😀
//
// Unicode:
// U+1F600
//
// Binary code point:
// 000011110110000000
//
// UTF-8 encoding:
//
// 11110000 10011111 10011000 10000000
//
// HEX:
//
// F0 9F 98 80


//-------------------------------- UTF-8 SUMMARY --------------------------------


// UTF-8 encoding formats:
//
// 1 BYTE:
// 0xxxxxxx
//
// DATA BITS:
// 7


// 2 BYTES:
// 110xxxxx 10xxxxxx
//
// DATA BITS:
// 5 + 6 = 11


// 3 BYTES:
// 1110xxxx 10xxxxxx 10xxxxxx
//
// DATA BITS:
// 4 + 6 + 6 = 16


// 4 BYTES:
// 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
//
// DATA BITS:
// 3 + 6 + 6 + 6 = 21


//-------------------------------- VERY IMPORTANT PATTERN --------------------------------


// Notice:
//
// 1 byte:
// 0xxxxxxx
//
// 2 bytes:
// 110xxxxx 10xxxxxx
//
// 3 bytes:
// 1110xxxx 10xxxxxx 10xxxxxx
//
// 4 bytes:
// 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
//
//
// Pattern:
//
// Number of leading 1s in the FIRST byte
// tells how many bytes belong to the character.
//
// 0        → 1 byte
// 110      → 2 bytes
// 1110     → 3 bytes
// 11110    → 4 bytes
//
// Every continuation byte starts with:
//
// 10xxxxxx


//-------------------------------- WHY VARIABLE LENGTH? --------------------------------


// UTF-8 uses variable length because it is efficient.
//
// English characters mostly fall inside U+0000 → U+007F.
//
// Therefore they need only:
//
// 1 byte
//
// Example:
//
// A → 41
// a → 61
// z → 7A
//
// But characters outside this range can require:
// 2, 3 or 4 bytes.
//
// This gives UTF-8:
// - backward compatibility with ASCII
// - efficient storage for English text
// - ability to represent the entire Unicode range



//-------------------------------- BYTE VS BIT --------------------------------


// 1 byte = 8 bits
//
// Example:
//
// 01100001
// ↑------↑
// 8 bits
//
// Hexadecimal makes this easier to represent:
//
// 01100001
// ↓
// 61
//
// Therefore:
//
// 1 byte
// = 8 bits
// = 2 hexadecimal digits
//
// Example:
//
// binary: 01100001
// hex:    61
// char:   a

//-------------------------------- FINAL MENTAL MODEL --------------------------------


// Suppose a file contains:
//
// a©€😀
//
// The file does NOT simply store:
//
// "a©€😀"
//
// At the byte level it stores UTF-8 bytes:
//
// a  → 61
// ©  → C2 A9
// €  → E2 82 AC
// 😀 → F0 9F 98 80
//
// So:
//
// Character count:
// 4 characters
//
// UTF-8 byte count:
// 1 + 2 + 3 + 4
// = 10 bytes
//
// This is why:
//
// number of CHARACTERS
// ≠
// number of BYTES
//
// This distinction is extremely important in programming.