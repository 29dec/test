// Simple client-side include for the shared navbar fragment.
// Works on GitHub Pages and with VS Code Live Server.
(function () {
  var placeholder = document.getElementById("navbar-placeholder");
  if (!placeholder) return;

  // Resolve path to navbar.html relative to current page
  var pathParts = window.location.pathname.split("/");
  // Replace last segment (current file) with navbar.html
  pathParts[pathParts.length - 1] = "navbar.html";
  var navbarPath = pathParts.join("/");

  fetch(navbarPath)
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to load navbar");
      return res.text();
    })
    .then(function (html) {
      placeholder.innerHTML = html;
    })
    .catch(function (err) {
      console.error(err);
    });
})();


