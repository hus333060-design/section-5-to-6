// In the cumputer we use unit bits & bytes to measure data.
// bits- 0 & 1s
// bytes-  8bits = 1bytes

// Types of Unit
// SI Units:-International System of Units. Ye globally accepted standard measurement system hai.
// Some example:-
// | Physical Quantity   | SI Unit  | Symbol |
// | ------------------- | -------- | ------ |
// | Length              | metre    | m      |
// | Mass                | kilogram | kg     |
// | Time                | second   | s      |
// | Electric current    | ampere   | A      |
// | Temperature         | kelvin   | K      |
// | Amount of substance | mole     | mol    |
// | Luminous intensity  | candela  | cd     |

// IEC Unit:-International Electrotechnical Commission. Computing/electrical systems mein IEC binary prefixes ko standardize karta hai.

// | Prefix |           Value | Symbol |
// | ------ | --------------: | ------ |
// | kibi   |     2¹⁰ = 1,024 | Ki     |
// | mebi   | 2²⁰ = 1,048,576 | Mi     |
// | gibi   |             2³⁰ | Gi     |
// | tebi   |             2⁴⁰ | Ti     |
// | pebi   |             2⁵⁰ | Pi     |

// Main difference:

// SI: powers of 10 → 1 kB = 1,000 bytes
// IEC: powers of 2 → 1 KiB = 1,024 bytes

// So KB ≠ KiB.

//-------------------------------- Binary Data at Physical Level -----------------------

// Computer ke andar har data ultimately binary form (0 and 1) mein represent hota hai.
// Lekin physically 0 aur 1 koi actual "numbers" nahi hote.
// Hardware 0/1 ko different physical states ke through represent karta hai.


// 1. DATA STORAGE
// ----------------

// SSD mein data NAND Flash memory cells mein store hota hai.

// Flash cell ke andar electric charge ko trap karke rakha ja sakta hai.
// Charge ki different levels/state ko electronics detect karti hai.

// Simplified:
// Physical state  ->  Binary interpretation
// Low/one state   ->  0
// High/another state -> 1

// NOTE:
// 0 aur 1 khud charge nahi hain.
// Charge/voltage/electrical state ko 0 ya 1 ke roop mein INTERPRET kiya jata hai.

// Modern SSDs mein ek cell sirf 0/1 tak limited nahi hota.
// Different charge levels store karke multiple bits per cell bhi store kiye ja sakte hain.

// SLC -> 1 bit/cell
// MLC -> 2 bits/cell
// TLC -> 3 bits/cell
// QLC -> 4 bits/cell


// 2. DATA TRANSFER
// ----------------

// Jab data ek hardware component se doosre component tak travel karta hai,
// tab binary data physically kisi signal ke form mein transfer hota hai.

// Ye signal medium ke according different form le sakta hai.


// A. COPPER CABLE
// ----------------

// Copper wires mein data electrical signals ke through transfer hota hai.

// Electrical signal ke voltage/current mein controlled changes
// binary information ko represent karte hain.

// Simplified:
// Signal state A -> 0
// Signal state B -> 1


// B. FIBER OPTIC
// ----------------

// Fiber-optic cable mein data electrical signal ke bajaye
// LIGHT PULSES ke form mein transfer hota hai.

// Light ke different states/patterns ko data represent karne ke liye use kiya jata hai.

// Simplified:
// No/light state  -> 0
// Light/another state -> 1

// Actual high-speed communication systems mein encoding/modulation
// kaafi complex hoti hai; har 0/1 simply ek single light pulse nahi hota.


// C. WIRELESS
// ----------------

// Wi-Fi, 4G, 5G etc. mein data electromagnetic waves ke
// through wirelessly transfer hota hai.

// Information ko electromagnetic carrier wave ke properties
// ko change karke encode kiya jata hai.

// Example properties:
// - Amplitude
// - Frequency
// - Phase

// Isliye ye kehna ki:
// "0 aur 1 sirf wave ki amplitude par depend karte hain"
// completely correct nahi hai.

// Different communication systems different modulation/encoding
// techniques use karte hain.

