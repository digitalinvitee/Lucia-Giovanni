// ===============================
// LUCIA & GIOVANNI
// PAPER WEDDING INVITATION APP
// ===============================

// ALWAYS OPEN FROM FIRST PAGE
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
  }

 window.scrollTo(0, 0);
});
// MUSIC

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicStarted = false;

function startMusic() {
  if (!musicStarted) {
    music.volume = 0;

    music.play().then(() => {
      musicBtn.classList.add("active");
      musicBtn.innerHTML = "❚❚";
      musicStarted = true;

      let volumeUp = setInterval(() => {
        if (music.volume < 0.38) {
          music.volume = Math.min(music.volume + 0.02, 0.38);
        } else {
          clearInterval(volumeUp);
        }
      }, 120);
    }).catch(() => {
      musicStarted = false;
    });
  }
}

function toggleMusic() {
  if (music.paused) {
    startMusic();
  } else {
    music.pause();
    musicBtn.classList.remove("active");
    musicBtn.innerHTML = "♫";
  }
}

musicBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  toggleMusic();
});

["click", "scroll", "touchstart"].forEach((event) => {
  window.addEventListener(event, startMusic, { once: true });
});


// RSVP FORM

const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", function (e) {
    e.preventDefault();

    rsvpMessage.classList.add("show");
    rsvpForm.reset();
  });
}


// GUESTBOOK

const guestbookForm = document.getElementById("guestbookForm");
const messagesList = document.getElementById("messagesList");

if (guestbookForm) {
  guestbookForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = guestbookForm.querySelector("input").value;
    const message = guestbookForm.querySelector("textarea").value;

    const messageCard = document.createElement("div");
    messageCard.classList.add("message-card");

    messageCard.innerHTML = `
      <strong>${name}</strong>
      <p>${message}</p>
    `;

    messagesList.prepend(messageCard);
    guestbookForm.reset();
  });
}


// SOFT PAGE FADE ON LOAD

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});


// HERO SOFT PARALLAX

const homeContent = document.querySelector(".home-content");

window.addEventListener("scroll", () => {
  if (homeContent) {
    const scroll = window.scrollY;

    homeContent.style.opacity = Math.max(1 - scroll / 620, 0);
    homeContent.style.transform = `translateY(${scroll * 0.05}px)`;
  }
});