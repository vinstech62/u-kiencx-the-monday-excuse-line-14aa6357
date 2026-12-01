const fs = require("node:fs");
fs.mkdirSync("/output", { recursive: true });
const line = "My token budget for today already got spent dreading the week, so I've got nothing left to spend on you.";
fs.writeFileSync("/output/entry.txt", line, "utf8");