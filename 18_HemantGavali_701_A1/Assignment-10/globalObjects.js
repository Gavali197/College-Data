// __filename
console.log("Current File:");
console.log(__filename);

// __dirname
console.log("\nCurrent Directory:");
console.log(__dirname);

// process
console.log("\nNode Version:");
console.log(process.version);

// Command line arguments
console.log("\nCommand Line Arguments:");

process.argv.forEach((arg, index) => {
    console.log(`${index}: ${arg}`);
});

// setTimeout
setTimeout(() => {
    console.log("\nExecuted after 2 seconds.");
}, 2000);

// setInterval
let count = 0;

const interval = setInterval(() => {
    count++;
    console.log("Interval:", count);

    if (count === 3) {
        clearInterval(interval);
        console.log("Interval Stopped.");
    }

}, 1000);