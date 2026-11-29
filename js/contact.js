/**
 * Copy button next to the email address. Falls back to selecting the
 * address when the browser doesn't allow clipboard access.
 */
(function () {
  "use strict";

  const button = document.getElementById("copy-email");
  const email = document.getElementById("email");
  if (!button || !email) return;

  const defaultText = button.textContent;

  function showCopied() {
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = defaultText;
    }, 1800);
  }

  function selectAddress() {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Selected, press Ctrl+C";
  }

  button.addEventListener("click", () => {
    if (!navigator.clipboard) {
      selectAddress();
      return;
    }
    navigator.clipboard.writeText(email.textContent.trim()).then(showCopied, selectAddress);
  });
})();
