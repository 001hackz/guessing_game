const sub = document.getElementById("sub");

let num = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 10;

    sub.onclick = function() {
    attempts++;
    
        const high = document.getElementById("high");
        const low = document.getElementById("low");
        const correct = document.getElementById("correct");
        const guess = Number(document.getElementById("guess").value);
        
        high.innerHTML = "";
        low.innerHTML = "";
        correct.innerHTML = "";

   
    
        switch (true) {
            case attempts == maxAttempts:
                window.alert("Game over! The number was " + num);
                num = Math.floor(Math.random() * 100) + 1; 
                attempts = 0;
                break;
            case guess == num:
                correct.innerHTML = "Correct! You guessed the number in " + attempts + " attempts.";
                high.innerHTML = "";
                low.innerHTML = "";
                num = Math.floor(Math.random() * 100) + 1;
                attempts = 0;
                break;
            case guess < num:
                low.innerHTML = "Too low!";
                break;
            case guess > num:
                high.innerHTML = "Too high!";
                break;
            
           
        }
    }