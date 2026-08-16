//-------------------------------- Character Sets -----------------------

// Character Set:
// Characters ki ek predefined list hoti hai,
// jisme har character ko ek unique numeric code assign kiya jata hai.

// Example:
// A -> 65
// B -> 66
// C -> 67
// a -> 97
// b -> 98
// 0 -> 48


// 1. ASCII
// ----------------

// ASCII ek character encoding standard bhi hai aur
// historically character set ke roop mein use hua.

// Original ASCII:
// 7 bits -> 128 characters

// Example:
// 'A' -> 65 -> 01000001
// 'B' -> 66 -> 01000010
// 'a' -> 97
// '0' -> 48

// ASCII mainly English letters, digits,
// punctuation and control characters cover karta hai.

// Problem:
// ASCII mein Hindi, Chinese, Arabic, Emoji etc.
// ke liye enough characters nahi hain.


// 2. UNICODE
// ----------------

// Unicode ka purpose hai duniya ke almost all writing systems
// ke characters ko unique code points dena.

// Examples:
// 'A' -> U+0041
// 'a' -> U+0061
// '₹' -> U+20B9
// '😀' -> U+1F600

// Unicode ek HUGE character repertoire define karta hai.

// IMPORTANT:
// Unicode code point assign karta hai,
// lekin code point ko bytes mein store/transfer karne ke liye
// encoding ki zarurat hoti hai.
// It is uses the hexa system to charcter


// 3. CHARACTER SET vs ENCODING
// ----------------------------

// Character Set:
// "Kaun-kaun se characters exist karte hain
// aur unke code points kya hain?"

// Encoding:
// "Un code points ko actual bytes mein kaise represent/store/transfer karein?"


// Example:

// Character:
// 'A'

// Unicode code point:
// U+0041

// UTF-8 encoding:
// 01000001

// So:
//
// Character -> Code Point -> Encoding -> Bytes
//
// 'A' -> U+0041 -> UTF-8 -> 0x41


// unicode ke charcter utf-8 use karte hai jaha par 8 bits use hoti hai mtlb maximun-11111111 kar sakte 255 hai to unicode 11 lakh charcter kaise store ho rhe hai?

// Naam mein 8 ka matlab ye nahi ki har character exactly 8 bits ka hoga.

// UTF-8 variable-length encoding hai. Ek Unicode character ko 1 se 4 bytes tak lag sakte hain.