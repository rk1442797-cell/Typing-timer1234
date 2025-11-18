<script>
    const startBtn = document.getElementById("startBtn");
    const startScreen = document.getElementById("startScreen");
    const appContainer = document.getElementById("appContainer");

    const quote = document.getElementById("quote").innerText;
    const typed = document.getElementById("typed");
    const timerDisplay = document.getElementById("timer");
    const resetBtn = document.getElementById("reset");
    const stopBtn = document.getElementById("stop");
    const countBtn = document.getElementById("countBtn");
    const wordCountDisplay = document.getElementById("wordCount");
    const report = document.getElementById("report");
    const bgMusic = document.getElementById("bgMusic");
    const keySound = document.getElementById("keySound");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const progressBar = document.getElementById("progressBar");
    const achievement = document.getElementById("achievement");

    const finalTime = document.getElementById("finalTime");
    const finalWords = document.getElementById("finalWords");
    const finalSpeed = document.getElementById("finalSpeed");
    const finalAccuracy = document.getElementById("finalAccuracy");

    const tikSound = document.getElementById("tikSound");

    let startTime, timerInterval, elapsedTime = 0;
    let running = false;

    let lastWordCount = 0;
    let lastCheckTime = Date.now();
    const totalGoal = 50;
    let milestones = [10, 25, 50, 100];
    let reached = [];

    startBtn.addEventListener("click", () => {
      bgMusic.play();
      startScreen.style.display = "none";
      appContainer.style.display = "block";
    });

    typed.addEventListener("input", () => {
      if (!running) {
        running = true;
        startTime = new Date().getTime() - elapsedTime;
        timerInterval = setInterval(updateTimer, 10);
      }

      keySound.currentTime = 0;
      keySound.play();

      liveWordCount();
    });

    function updateTimer() {
      const currentTime = new Date().getTime();
      elapsedTime = currentTime - startTime;
      timerDisplay.textContent = `Time: ${(elapsedTime / 1000).toFixed(2)}s`;
    }

    stopBtn.addEventListener("click", () => {
      if (running) {
        clearInterval(timerInterval);
        bgMusic.pause();
        running = false;
        showReport();
      } else {
        running = true;
        startTime = new Date().getTime() - elapsedTime;
        timerInterval = setInterval(updateTimer, 10);
        bgMusic.play();
      }
    });

    resetBtn.addEventListener("click", () => {
      clearInterval(timerInterval);
      bgMusic.pause();
      bgMusic.currentTime = 0;
      running = false;
      elapsedTime = 0;
      typed.value = "";
      timerDisplay.textContent = "Time: 0.00s";
      wordCountDisplay.textContent = "Words: 0";
      progressBar.style.width = "0%";
      report.style.display = "none";
      reached = [];
    });

    countBtn.addEventListener("click", liveWordCount);

    function liveWordCount() {
      const text = typed.value.trim();
      const words = text === "" ? 0 : text.split(/\s+/).length;
      wordCountDisplay.textContent = `Words: ${words}`;

      // Update progress bar
      const progress = Math.min((words / totalGoal) * 100, 100);
      progressBar.style.width = progress + "%";

      // Background pulse
      pulseBackground(words);

      // Check achievements
      checkAchievements(words);
    }

    function showReport() {
      const timeSec = elapsedTime / 1000;
      const words = typed.value.trim().split(/\s+/).filter(Boolean).length;
      const minutes = timeSec / 60;
      const wpm = words > 0 ? (words / minutes).toFixed(1) : 0;

      const accuracy = calculateAccuracy(typed.value, quote);

      finalTime.textContent = `⏱ Time Taken: ${timeSec.toFixed(2)} seconds`;
      finalWords.textContent = `✍️ Total Words: ${words}`;
      finalSpeed.textContent = `⚡ Typing Speed: ${wpm} WPM`;
      finalAccuracy.textContent = `🎯 Accuracy: ${accuracy}%`;

      report.style.display = "block";
    }

    function calculateAccuracy(userText, originalText) {
      const userWords = userText.trim().split(/\s+/);
      const originalWords = originalText.trim().split(/\s+/);
      let correct = 0;
      for (let i = 0; i < userWords.length; i++) {
        if (userWords[i] === originalWords[i]) correct++;
      }
      return ((correct / originalWords.length) * 100).toFixed(1);
    }

    // Scroll button
    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        scrollTopBtn.style.display = "block";
      } else {
        scrollTopBtn.style.display = "none";
      }
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Background pulse
    function pulseBackground(words) {
      const now = Date.now();
      const deltaWords = words - lastWordCount;
      const deltaTime = (now - lastCheckTime) / 1000;
      const wps = deltaWords / deltaTime;
      if (wps > 0.5) {
        document.body.style.background = "linear-gradient(135deg, #0f3460, #1a1a2e, #06d6a0)";
      } else {
        document.body.style.background = "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)";
      }
      lastWordCount = words;
      lastCheckTime = now;
    }

    // Achievements + Tik Tik sound at 50 words
    function checkAchievements(words) {
      for (let goal of milestones) {
        if (words >= goal && !reached.includes(goal)) {
          reached.push(goal);
          showAchievement(`🏆 Wow! You typed ${goal} words!`);

          // ✅ Play Tik Tik Sound when reaching 50 words
          if (goal === 50) {
            tikSound.currentTime = 0;
            tikSound.play();
          }
        }
      }
    }

    function showAchievement(text) {
      achievement.textContent = text;
      achievement.style.display = "block";
      setTimeout(() => { achievement.style.display = "none"; }, 3000);
    }
  </script>