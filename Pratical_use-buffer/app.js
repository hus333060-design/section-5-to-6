// # 📦 Practical Use Cases of Buffers in Node.js
// ## 📁 1. Reading Files

// When `fs.readFile()` / `fs.readFileSync()` is used **without an encoding**, Node.js returns the file data as a `Buffer`.
// import fs from "node:fs";

// const data = fs.readFileSync("file.txt");

// console.log(data);            // <Buffer ...>
// console.log(data.toString()); // Actual file content

// If encoding is provided, Node.js returns a string:

// const data = fs.readFileSync("file.txt", "utf8");

// console.log(data); // string

// => Buffer is useful for handling **binary data** such as images, audio, videos, PDFs, etc.

// ---

// ## 🌐 2. Receiving Data from Client
// When a client sends an HTTP request body to a Node.js server, the HTTP data is transferred as bytes.
// Node.js exposes incoming request body chunks as **Buffer objects**.

// import http from "node:http";

// const server = http.createServer((req, res) => {

//   req.on("data", (chunk) => {
//     console.log(chunk); // <Buffer ...>
//   });

//   req.on("end", () => {
//     res.end("Hello from server");
//   });

// });

// server.listen(3000, () => {
//   console.log("Listening on http://localhost:3000");
// });

// ### Why `data` can come multiple times?

// The request body may be larger than one chunk.
// text
// Client
//   |
//   | HTTP request body
//   v
// Node.js
//   |
//   +--> chunk 1 (Buffer)
//   +--> chunk 2 (Buffer)
//   +--> chunk 3 (Buffer)
//   |
//   +--> end

// So:

// req.on("data", (chunk) => {
//   // may run multiple times
// });

// And:

// req.on("end", () => {
//   // complete body received
// });

// ---

// ## 🌐 3. Why Browser URL Gives GET Request?

// When you simply open:
// text
// http://localhost:3000

// the browser normally sends:
// text
// GET / HTTP/1.1

// A normal GET request has no request body, so:

// req.on("data", ...)

// will generally not receive body data.

// To send body data, use a POST request:

// fetch("http://localhost:3000", {
//   method: "POST",
//   body: "Anshu"
// })
//   .then((res) => res.text())
//   .then((data) => {
//     console.log(data);
//   });

// Now the server receives `"Anshu"` in the request body.

// ---

// ## 🔍 4. Seeing the Buffer

// req.on("data", (chunk) => {
//   console.log(chunk);
// });

// You may see something like:
// text
// <Buffer 41 6e 73 68 75>

// These are hexadecimal byte values.

// For example:
// text
// 41 -> A
// 6e -> n
// 73 -> s
// 68 -> h
// 75 -> u

// You can convert the Buffer into text:

// req.on("data", (chunk) => {
//   console.log(chunk.toString());
// });

// Output:
// text
// Anshu

// ---

// ## 📦 5. Collecting the Complete Request Body

// Because `data` can fire multiple times, don't assume one `chunk` contains the complete body.

// const chunks = [];

// req.on("data", (chunk) => {
//   chunks.push(chunk);
// });

// req.on("end", () => {
//   const body = Buffer.concat(chunks);

//   console.log(body);
//   console.log(body.toString());

//   res.end("Data received");
// });

// ### Flow
// text
// chunk 1
//    ↓
// chunk 2
//    ↓
// chunk 3
//    ↓
// Buffer.concat()
//    ↓
// Complete Buffer

// ---

// ## 📁 6. Writing Received Buffer to a File

// You can write a complete Buffer to a file:

// import fs from "node:fs/promises";

// req.on("data", (chunk) => {
//   // collect chunks
// });

// req.on("end", async () => {
//   const body = Buffer.concat(chunks);

//   await fs.writeFile("file.txt", body);

//   res.end("File written");
// });

// ⚠️ Don't normally do this:

// req.on("data", (chunk) => {
//   fs.writeFile("file.txt", chunk);
// });

// Because `data` may fire multiple times, and each `writeFile()` call can overwrite the previous file contents.

// ---

// ## 🚰 7. Important: Request is a Stream

// `req` is a **Readable Stream**.

// That's why we can use:

// req.on("data", ...)
// req.on("end", ...)

// The data flows as:
// text
// Client
//   ↓
// HTTP Request
//   ↓
// Readable Stream (req)
//   ↓
// Buffer chunks
//   ↓
// Application

// For large files, streams are more memory-efficient than collecting the entire file into one Buffer.

// ---



// Limitions of Nodejs
// 1.it can be inefficient for large data.
// Suppose 4GB ki file
// const data = await fs.readFile("large-file.mp4");
// it will be loading full in ram. so server or video can stop and .

// to slove it we will Streram.

