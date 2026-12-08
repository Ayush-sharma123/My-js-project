
let btn = document.querySelectorAll(".tap")
let newgame = document.querySelector("#shuru")
let reset = document.querySelector("#clear")
let message = document.querySelector("#show")






localStorage.setItem
let currentPlayer = prompt("Select the x or o")

while (currentPlayer !== "o" && currentPlayer !== "x") {
    currentPlayer = prompt("Select O or X");

    if (currentPlayer === null || currentPlayer.trim() === "") {
        currentPlayer = "";
        continue;
    }


}





currentPlayer = currentPlayer.toUpperCase()
let start = currentPlayer;




let winner = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]




]
let gameActive = true;

btn.forEach(element => {
    element.addEventListener("click", () => {
        if (gameActive === false) {
            return;
        }

        if (element.textContent === "") {


            if (currentPlayer === "X") {
                element.textContent = "X"
                currentPlayer = "O"
                element.style.color = "blue"
            }
            else {
                if (currentPlayer === "O") {
                    element.textContent = "O"
                    currentPlayer = "X"
                    element.style.color = "red"
                }
            }
        }
        winner.forEach(value => {
            let pos0 = btn[value[0]].textContent
            let pos1 = btn[value[1]].textContent
            let pos2 = btn[value[2]].textContent
            if (pos0 !== "" && pos1 !== "" && pos2 !== "") {
                if (pos0 === pos1 && pos1 === pos2) {

                    console.log("winner");
                    alert("if you want play more game click on the new or reset button")

                    message.style.display = "initial"
                    message.textContent = (`The winner is ${pos0}`)

                    gameActive = false;

                }

            }

        });

    })
})
newgame.addEventListener("click", function () {
    btn.forEach(element => {
        element.textContent = ""

    })
    currentPlayer = prompt()
    while (currentPlayer !== "o" && currentPlayer !== "x") {
        currentPlayer = prompt("Select O or X");

        if (currentPlayer === null || currentPlayer.trim() === "") {
            currentPlayer = "";
            continue;
        }


    }
    currentPlayer = currentPlayer.toUpperCase()
    message.textContent = ""
    gameActive = true
})
reset.addEventListener("click", () => {
    btn.forEach(element => {
        element.textContent = ""

    })
    currentPlayer = start
    message.textContent = ""
    gameActive = true

})



