function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 1 Completed");
            resolve(10);
        }, 1000);
    });
}

function task2(value) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 2 Completed");
            resolve(value * 2);
        }, 1000);
    });
}

function task3(value) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 3 Completed");
            resolve(value + 5);
        }, 1000);
    });
}

task1()
    .then(task2)
    .then(task3)
    .then((result) => {
        console.log("Final Result:", result);
    })
    .catch((err) => {
        console.log("Error:", err);
    });