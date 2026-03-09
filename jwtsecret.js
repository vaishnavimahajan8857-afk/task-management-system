import crypto from "crypto";

const secret = crypto.randomBytes(64).toString("hex");
console.log("\nGenerated JWT Secret Key:\n");
console.log(secret);
console.log("\nCopy this key and paste inside .env as JWT_SECRET=\n");
