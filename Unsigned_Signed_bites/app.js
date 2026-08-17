// Way to represent binary.

//1. unsigned binary number
//=> An unsigned binary number is a binary number that represents only non-negative values (0 and positive integers). It does not have a sign bit to indicate whether the number is positive or negative.

// Example:-  1 - 00000001 , 2:-00000010 , 3:- 00000011 , 5:- 00000101

// 1. 8 bit unsigned :- range:- [0,255]
// A. smallest value can be possible here:- 000000000 = 0 (decimal)
// B. Largest value can be possible here:- 111111111= 225(in decimal)


// 2.Signed binary number:- Usually fixed-width signed integers mein leftmost (MSB) bit sign ko represent karti hai. positive + negative + 0.
// in postive number :- MSB is a 0.
// in Negative number :- MSB is a 1.
// Egmaple :- 
// 0 1111111
// ↑
// sign bit

// A. postive maximum:- 01111111 = 127 . 
// B. Negative mainmum:- 11111111 ----- 10000000 ------- 10000000 + 1 =  100000001 (-127)
// it is  negative side value 
// so range = [-128,128 ]

// Note:- if you read 10000000 - it is 128 in decimal and if you read as singed value it is a :- -127

// Egample = 150 = 1001 0110 -- in unsigned 
//  150 :- -106 -- in signed  par kaise ?
// -- 150 =  1001 0110 --- 1 is used for - negative representation:- rest of toggle--- 1101001-- 1101001 +1 = 1101010 (106) ---   (-106)
    
// Notice in singed can represent largert value :- 11111111 = -1
