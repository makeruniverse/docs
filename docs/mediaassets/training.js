// Training videos: the "Finish Training" button unlocks only after most of the
// video has actually been played. Skipped parts do not count.
//
// Markup (see studios/hardware-studio.md):
//   <div class="training">
//     <iframe src="https://www.youtube.com/embed/VIDEO_ID?enablejsapi=1" ...></iframe>
//     <a class="button training-btn" href="FABMAN_TRAINING_URL">Finish Training</a>
//   </div>

(function () {
  const REQUIRED_SHARE = 0.9; // share of the video that must be watched
  const MAX_STEP = 2.5;       // seconds between checks that still count as playing (allows up to ~2x speed)

  const trainings = document.querySelectorAll(".training");
  if (trainings.length === 0) return;

  trainings.forEach(function (training) {
    const button = training.querySelector(".training-btn");
    button.dataset.href = button.getAttribute("href");
    button.removeAttribute("href");
    button.classList.add("btn-disabled");
    button.setAttribute("aria-disabled", "true");

    const status = document.createElement("p");
    status.className = "training-status";
    status.textContent = "Watch the video to unlock the button.";
    button.before(status);
  });

  function unlock(training) {
    const button = training.querySelector(".training-btn");
    button.setAttribute("href", button.dataset.href);
    button.classList.remove("btn-disabled");
    button.removeAttribute("aria-disabled");
    training.querySelector(".training-status").textContent =
      "Thanks for watching! You can now finish the training.";
  }

  function track(training) {
    const iframe = training.querySelector("iframe");
    const watched = new Set(); // whole seconds of the video that were played
    let last = null;
    let timer = null;

    function check(player) {
      const now = player.getCurrentTime();
      const duration = Math.floor(player.getDuration());
      if (last !== null && now > last && now - last <= MAX_STEP) {
        for (let s = Math.floor(last); s < Math.floor(now); s++) watched.add(s);
      }
      last = now;

      if (duration > 0) {
        const share = Math.min(watched.size / duration, 1);
        if (share >= REQUIRED_SHARE) {
          clearInterval(timer);
          unlock(training);
        } else {
          training.querySelector(".training-status").textContent =
            "Watch the video to unlock the button (" + Math.floor(share * 100) + "% watched).";
        }
      }
    }

    const player = new YT.Player(iframe, {
      events: {
        onStateChange: function (event) {
          if (timer !== null) check(player);
          clearInterval(timer);
          timer = null;
          last = player.getCurrentTime();
          if (event.data === YT.PlayerState.PLAYING) {
            timer = setInterval(function () { check(player); }, 1000);
          }
        },
      },
    });
  }

  window.onYouTubeIframeAPIReady = function () {
    trainings.forEach(track);
  };

  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(api);
})();
