function chatbot(question) {

    question = question.toLowerCase();

    if (question.includes("hello")) {
        return "Hello! Welcome to ABC College.";
    }

    if (question.includes("course")) {
        return "We offer BCA, MCA, BSc IT and MSc IT.";
    }

    if (question.includes("fee")) {
        return "The annual fee is ₹50,000.";
    }

    if (question.includes("admission")) {
        return "Admissions are open until July 31.";
    }

    if (question.includes("contact")) {
        return "Call us at 9876543210.";
    }

    if (question.includes("bye")) {
        return "Thank you! Have a nice day.";
    }

    return "Sorry, I don't understand your question.";
}

module.exports = chatbot;