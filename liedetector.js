const questions = [
    "Did you lie today?",
    "Are you hiding something?",
    "Are you telling the truth right now?",
    "Did you break a rule recently?"
  ];
  
  let startTime = 0;
  let backspaces = 0;
  let keystrokes = 0;
  
  const answerBox = document.getElementById("answer");
  
  // Load question
  document.getElementById("question").innerText =
    questions[Math.floor(Math.random() * questions.length)];
  
  answerBox.addEventListener("focus", () => {
    startTime = Date.now();
  });
  
  answerBox.addEventListener("keydown", (e) => {
    keystrokes++;
    if (e.key === "Backspace") backspaces++;
  });
  
  function analyze() {
    const text = answerBox.value.trim();
    if (!text) return alert("Type your answer!");
  
    document.getElementById("loading").classList.remove("hidden");
  
    setTimeout(() => {
      document.getElementById("loading").classList.add("hidden");
      showResult(text);
    }, 2000);
  }
  
  function showResult(text) {
    const timeTaken = (Date.now() - startTime) / 1000;
  
    let score = 100;
  
    if (timeTaken > 8) score -= 15;
    if (backspaces > 5) score -= 25;
    if (keystrokes < 10) score -= 15;
  
    score -= Math.floor(Math.random() * 20);
    score = Math.max(0, score);
  
    const resultEl = document.getElementById("result");
  
    if (score > 60) {
      resultEl.innerText = "Truth Likely ✅";
      resultEl.className = "truth";
    } else {
      resultEl.innerText = "Possible Lie ❌";
      resultEl.className = "lie";
    }
  
    document.getElementById("confidence").innerText = score + "%";
    document.getElementById("time").innerText = timeTaken.toFixed(1) + "s";
    document.getElementById("backs").innerText = backspaces;
  
    document.getElementById("resultSection").classList.remove("hidden");
  
    // Reset
    backspaces = 0;
    keystrokes = 0;
  }