const supportNotes = {
  confidence: {
    label: "Confidence",
    title: "You are ready",
    body: "You have already done the work. Let the interview be a conversation, not a performance.",
  },
  calm: {
    label: "Calm",
    title: "Breathe first",
    body: "Unclench your jaw. Drop your shoulders. Breathe in for four, hold for four, out for six.",
  },
  answer: {
    label: "Answer reset",
    title: "Take the second",
    body: "If you need a moment, say: 'That's a great question. Let me think about the best example.' That is confident, not awkward.",
  },
  after: {
    label: "After",
    title: "Come back to me",
    body: "No matter how it goes, text me when you are done. I want the full recap.",
  },
};

const sentDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

document.querySelectorAll("[data-sent-date]").forEach((node) => {
  node.textContent = sentDate;
});

document.querySelector("#open-mail").addEventListener("click", () => {
  document.querySelector("#preview-view").classList.add("hidden");
  document.querySelector("#letter-view").classList.remove("hidden");
  document.querySelector("#mail-status").textContent = "Opened";
});

document.querySelectorAll("[data-note]").forEach((button) => {
  button.addEventListener("click", () => {
    const note = supportNotes[button.dataset.note];

    if (!note) {
      return;
    }

    document
      .querySelectorAll("[data-note]")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    document.querySelector("#note-tag").textContent = note.label;
    document.querySelector("#note-title").textContent = note.title;
    document.querySelector("#note-body").textContent = note.body;
  });
});

document.querySelector("#seal-reply").addEventListener("click", () => {
  const reply = document.querySelector("#reply-text").value.trim();
  const fallback =
    "No perfect words needed. Just breathe, go in, and tell me everything after.";
  const sealedReply = document.querySelector("#sealed-reply");
  const label = document.createElement("strong");

  label.textContent = "Queued for after: ";
  sealedReply.replaceChildren(label, reply || fallback);
  sealedReply.classList.remove("hidden");
});
