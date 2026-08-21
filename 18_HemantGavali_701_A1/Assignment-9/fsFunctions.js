const fs = require("fs");

// Write to a file
fs.writeFileSync("newFile.txt", "This is a new file.");
console.log("newFile.txt created successfully.");

// Read a file
const data = fs.readFileSync("sample.txt", "utf8");
console.log("\nFile Content:");
console.log(data);

// Append data
fs.appendFileSync("newFile.txt", "\nAppended using appendFileSync.");
console.log("\nData appended.");

// Rename file
fs.renameSync("newFile.txt", "renamedFile.txt");
console.log("File renamed successfully.");

// Check if file exists
if (fs.existsSync("renamedFile.txt")) {
    console.log("renamedFile.txt exists.");
}

// Get file statistics
const stats = fs.statSync("renamedFile.txt");
console.log("\nFile Size:", stats.size, "bytes");

// Create directory
if (!fs.existsSync("DemoFolder")) {
    fs.mkdirSync("DemoFolder");
    console.log("DemoFolder created.");
}

// Read current directory
console.log("\nFiles in Current Directory:");
const files = fs.readdirSync(".");
console.log(files);