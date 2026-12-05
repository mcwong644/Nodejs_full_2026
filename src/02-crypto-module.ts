// https://youtu.be/XdH3gpcwnoA?si=G7Xj4qCcVEbitXcn
// import * as crypto from "node:crypto";
import crypto from "node:crypto";

//builtin node js module for cryptography

// unique random number generator
const requestId = crypto.randomUUID();

console.log("Randomuuid :", requestId);

//
// generate random bytes
const randomBytes = crypto.randomBytes(16).toString("hex");
console.log("RandomBytes :", randomBytes);

const randomBytes32 = crypto.randomBytes(32).toString("hex");
console.log("RandomBytes32 :", randomBytes32);

const randomBytesx = crypto.randomBytes(16);
console.log("Hex:", randomBytesx.toString("hex"));
console.log("base64:", randomBytesx.toString("base64"));
console.log("ascii:", randomBytesx.toString("ascii"));

//crypto.createHash is one way, cannot be used for password hashing,
//use bcrypt or argon2 for that

const text = "Hello, node";

const hash1 = crypto.createHash("sha256").update(text).digest("hex");
console.log("Hash1:", hash1);

const hash2 = crypto.createHash("sha256").update(text).digest("hex");
console.log("Hash2:", hash2);
console.log("Hash1 === Hash2:", hash1 === hash2);

//crypto.createHmac is another way to create a hash, but it uses a secret key
const secretKey = "my-secret-key";
const hmac1 = crypto.createHmac("sha256", secretKey).update(text).digest("hex");
console.log("Hmac1:", hmac1);

const message = "User_id=1";

const signature = crypto
  .createHmac("sha256", secretKey)
  .update(message)
  .digest("hex");
console.log("Signature:", signature);
console.log("message:", message);
console.log("secretKey:", secretKey);

const signatureVerify = crypto
  .createHmac("sha256", secretKey)
  .update(message)
  .digest("hex");

console.log("SignatureVerify:", signatureVerify);
console.log("Signature === SignatureVerify:", signature === signatureVerify);
