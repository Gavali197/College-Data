const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("sampleFolder.zip");
const archive = archiver("zip", {
    zlib: { level: 9 }
});

output.on("close", () => {
    console.log("ZIP created successfully");
});

archive.on("error", err => {
    throw err;
});

archive.pipe(output);
archive.directory("sampleFolder/", false);
archive.finalize();