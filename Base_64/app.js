// Base 64
// :- It is charcter encoding technique that convert binary data into text/string .
// it can be represent possible 64 charcters sets. A_Z, a-z , + , / , =

// 1. why is it 64 charcters?
// 1 byte = 8 bits (10101010)
// Base64 divides 8bits into 6 bits- to use.
// 101101 10
// Therefore it works on the 6 bits , so 2^6=64

// 2. Methods:-
// 1.btoa() :- it used to convert in base64 encoding it is standard js method.

// const encoded = btoa("Hello");

// console.log(encoded); // SGVsbG8=

// how it changed?
// H = 72  = 01001000
// e = 101 = 01100101
// l = 108 = 01101100
// l = 108 = 01101100
// o = 111 = 01101111

// H        e        l        l        o
// 01001000 01100101 01101100 01101100 01101111

// 2.Rules Base64 3 bytes = 24 bits ko leta hai:
// H          e          l
// 01001000   01100101   01101100
// form hoga:- 010010000110010101101100
// Divide into 6 bits groups
// 010010 | 000110 | 010101 | 101100

// 3.. Har 6-bit group ko decimal mein convert karo
// 010010 = 18 --> S
// 000110 = 6  ---> 6
// 010101 = 21 ---> V 
// 101100 = 44 ---> s

// Therfore:-
// Hel → SGVs
// 4.now rest;- "lo"
// l = 01101100
// o = 01101111
// =>0110110001101111
// Base64 we takes 3 bits in a row but here only 2 bytes. 1 byte is less to fill it with 0s.
// 01101100 01101111 00000000
// Now:- Do 6--6
// 011011 | 000110 | 111100 | 000000
// Decimal :- 27 | 6 | 60 | 0
// 27 → b
//  6 → G
// 60 → 8
//  0 → A

// but Lekin original data mein sirf 2 bytes the, A extra hai to iski padding kar deta =
// lo → bG8=



// Base64 in Nodejs
// 1.Convert into base64 by readfile() method
// import fs from "fs/promises"

// const a= await fs.readFile("text.txt","base64");
// console.log(a); // in the base64 anshu ---> YW5zaHU=


// 3. Write base64 into another file
// fs.writeFile("new-fie.txt","hello","base64"); // it will write like this;- YW5zaHU=


// practical :- Convert image -- text
// 1.Read the image and convert into Base64
import { readFile } from "fs"
import fs from "fs/promises"

// const Bufferimage=await fs.readFile("favicon/favicon-16x16.png");
// console.log(Bufferimage); // Buffer 89 50 4E 47 0D 0A 1A 0A ...  // it is hexa
// Binary :-
// 89 = 10001001
// 50 = 01010000
// 4E = 01001110  
// const a=Bufferimage.toString("base64");
// 100010010101000001001110
// 100010 | 010101 | 000001 | 001110
// 34 | 21 | 1 | 14
//  i V B O

// console.log(a);  // iVBO....

// fs.writeFile("new-file.txt",a);
// Note :- see new.file.txt size i shoud be equal to image size but it has been increated apporx 1.3 times.

// Note:-we have text of the image.png whatever we can made again only by it.
// const buffer=await fs.readFile("new-file.txt");

// const utf_8=buffer.toString();

// fs.writeFile("image.png",utf_8,"base64");


// => we can do read after disply(write) in html.how?
{/* <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAktJREFUOE+Nk01oE0EUx/9vN58tIoKKKKKgBETQ0g9KEquQioKIJ4XeRGtsL1bwWkREevPSXjQlQfAggh48iGgpEQ00SIjUgkhalYoookJJTJr9mNknO2ta09biwA7Mf9777bwvworFs7E2gAbASAC827umeRCyAKcoMjX9tws1Dvw5GsYijQJ0wfVYCf5zZoDTaOHLtDNfV2h3U851egqmw/9wbJKl7eT0Co5TLF/3AKXYOEDJ/3FWNgwYZSsd7i4kScXM9HqdZ6/JtWqChSk6iWfjt8AYbFh9+qZh4pUPpxM2Nm1gJS/8IjzM+nGsW2DXNkdpwnRgVe0UcSleAhBpAK6MhjHzMYRThxYxdMZU8tiDIB69DKE9InDzUk1p0nZgVKw54lLMBCjQAFzPBJEt+nH+pIWzJywl330SQOZxAIkOG9f6PagLMMu23QSomwAzMPNeR9c+CV33sFIChXc6DuyVIALCQcA2JOyqcAHLIQynQhgZMNYtxvDtEEYGDRgVG9KWc01JvDfhx46tjCNtYk3Ii2kfvnwn9PVaqC9YbjXHm8roPvXGnSB6uwR6DsomSO6NjsmCD1fPmRBV9+8Ok8adqxpJSOD+pB9vP+jYvsUr49cfhP17JPqO2pB1AWFIEDjdGi8ml1pZlvFM92k9jSlwk/mz7I3E5o0MdhhWVajsA5xrpcByK6vunIqGDV2MaX6tX/NpRJoXgSMZ0nLU55oRONNCgSF3Dlxh1dTV8h3tYLrI4AQxqXFm4nlmeq5pnGqNFt22X1q/AdOtFcyAcp0ZAAAAAElFTkSuQmCC " alt="" /> */}

// Why do we use bash64?
// Some System based on text-oriented and when handle the raw binary data of these it can be convient and unsafe.





