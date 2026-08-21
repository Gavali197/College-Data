const readline = require("readline");
const chatbot = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("===== College Chatbot =====");
console.log("Type 'bye' to exit.");

function askQuestion() {

    rl.question("You: ", (input) => {

        console.log("Bot:", chatbot(input));

        if (input.toLowerCase() === "bye") {
            rl.close();
        } else {
            askQuestion();
        }

    });

}

askQuestion();