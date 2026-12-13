const composer = document.querySelector("#compose");
const form = document.querySelector("#contact-form");
const draft = document.querySelector("#contact-draft");
const draftText = document.querySelector("#draft-text");
const feedback = document.querySelector("#copy-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.namedItem("name");
  const topic = form.elements.namedItem("topic");
  const message = form.elements.namedItem("message");
  name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
  message.setCustomValidity(message.value.trim() ? "" : "Enter a message.");
  if (!form.reportValidity()) return;

  draftText.value = [
    topic.value,
    "",
    "Hi Tony,",
    "",
    message.value.trim(),
    "",
    name.value.trim(),
  ].join("\n");
  feedback.textContent = "";
  draft.hidden = false;
  document.querySelector("#draft-title").focus();
});

form.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  draft.hidden = true;
});

document.querySelector("#copy-draft").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(draftText.value);
    feedback.textContent = "Draft copied. Open LinkedIn to send it.";
  } catch {
    draftText.focus();
    draftText.select();
    feedback.textContent = "Draft selected. Use your device’s copy command.";
  }
});

composer.hidden = false;
