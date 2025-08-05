document.addEventListener("DOMContentLoaded", function () {
  const pieces = document.querySelectorAll("#puzz i");
  const targets = document.querySelectorAll("#puz i");
  let totalClicks = 0;

  // Randomize position of puzzle pieces
  pieces.forEach(piece => {
    piece.style.left = Math.random() * 250 + "px";
    piece.style.top = Math.random() * 250 + "px";

    piece.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", piece.className);
    });

    piece.addEventListener("click", () => {
      document.querySelectorAll(".clicked").forEach(el => el.classList.remove("clicked"));
      piece.classList.add("clicked");
      totalClicks++;
      document.getElementById("clicks").innerText = totalClicks;
    });
  });

  targets.forEach(target => {
    target.addEventListener("dragover", (e) => e.preventDefault());

    target.addEventListener("drop", (e) => {
      e.preventDefault();
      const droppedClass = e.dataTransfer.getData("text/plain");

      if (target.classList.contains(droppedClass)) {
        target.classList.add("dropped");
        const droppedPiece = document.querySelector(`#puzz .${droppedClass}`);
        droppedPiece.classList.add("done");

        checkWin();
      }
    });

    target.addEventListener("click", () => {
      const selected = document.querySelector("#puzz .clicked");
      if (!selected) return;

      const selectedClass = selected.className;

      if (target.classList.contains(selectedClass)) {
        target.classList.add("dropped");
        selected.classList.add("done");
        selected.classList.remove("clicked");

        checkWin();
      }
    });
  });

  function checkWin() {
    if (document.querySelectorAll("#puz .dropped").length === 9) {
      const board = document.getElementById("puz");
      board.classList.add("allDone");

      setTimeout(() => {
        resetPuzzle();
      }, 1500);
    }
  }

  function resetPuzzle() {
    document.querySelectorAll("#puz i").forEach(i => i.classList.remove("dropped"));
    document.querySelectorAll("#puzz i").forEach(i => {
      i.classList.remove("done");
      i.style.left = Math.random() * 250 + "px";
      i.style.top = Math.random() * 250 + "px";
    });

    document.getElementById("puz").classList.remove("allDone");
  }
});
document.getElementById("clicks").innerText = totalClicks