'use strict';

fetch('https://hookbox.internal.krawmire.dev/log/personal_landing_github', {
  method: 'POST',
  body: JSON.stringify({
    type: "personal_landing_github",
    data: {
      url: window.location.href,
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      screen: {
        width: screen.width,
        height: screen.height,
      }
    }
  })
});

// footer year
const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();
