        const heading = document.getElementById("main-heading");
        const button = document.getElementById("magic-btn");
        const counter = document.getElementById("click-counter");

        let clickCount = 0;

        button.onclick = function () {
            const name = prompt("What is your name?");
    
            if (name) {
                heading.textContent = `Hello, ${name}!`;
            }

            clickCount++;
            counter.textContent = `You’ve clicked the button ${clickCount} time(s).`;
        };