let btns = document.querySelectorAll(".box");
let choiceX = true;
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let winner = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = btns[pattern[0]].innerText;
    let pos2Val = btns[pattern[1]].innerText;
    let pos3Val = btns[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val == pos2Val && pos2Val == pos3Val) {
        console.log("Winner ", pos1Val);
        disabledBoxes();
        showWinner(pos1Val);
        winner = false;
        return;
      }
    }
  }
  let filledBoxes = 0;
  for (let btn of btns) {
    if (btn.innerText !== "") {
      filledBoxes++;
    }
  }
  if (filledBoxes === 9 && winner) {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
  }
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("button was clicked");
    if (choiceX) {
      btn.innerText = "X";
      choiceX = false;
    } else {
      btn.innerText = "O";
      choiceX = true;
    }
    btn.disabled = true;
    checkWinner();
  });
});

const disabledBoxes = () => {
  for (let btn of btns) {
    btn.disabled = true;
  }
};

const enabledBoxes = () => {
  for (let btn of btns) {
    btn.disabled = false;
    btn.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations !! Winner is ${winner}`;
  msgContainer.classList.remove("hide");
};

const resetGame = () => {
  choiceX = true;
  enabledBoxes();
  msgContainer.classList.add("hide");
};

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
