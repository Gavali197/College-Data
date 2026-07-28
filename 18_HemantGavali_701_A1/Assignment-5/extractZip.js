const fs = require("fs");
const unzipper = require("unzipper");

fs.createReadStream("sampleFolder.zip")
.pipe(unzipper.Extract({ path: "ExtractedFiles" }))
.on("close", () => {
    console.log("Extraction completed.");
})
.on("error", (err) => {
    console.log("Extraction Error:", err.message);
});