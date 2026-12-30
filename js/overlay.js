// Blocks all interaction with the page but leaves scrolling working.
(() => {
  // Stop keyboard and screen reader access to everything underneath
  Array.from(document.body.children).forEach((el) => {
    if (el.tagName !== "SCRIPT") el.inert = true;
  });

  const blocks = ["wide", "wide hero-block", "", "", ""]
    .map((cls, i) => `<b class="${cls}" style="--n:${i}"></b>`)
    .join("");

  document.body.insertAdjacentHTML("beforeend", `
    <div class="build-layer" role="status">
      <div class="build-card">
        <div class="build-window" aria-hidden="true">
          <div class="build-bar"><i></i><i></i><i></i></div>
          <div class="build-page">${blocks}</div>
        </div>
        <div class="build-progress" aria-hidden="true"><span></span></div>
        <h2>We're building our website</h2>
        <p>Scroll to take a peek. Shopping opens soon.</p>
      </div>
    </div>`);
})();
