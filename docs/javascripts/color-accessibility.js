(function () {
  "use strict";

  var storageKey = "toontowndoc:color-theme";
  var defaultTheme = "improved-dark";
  var themes = [
    { value: "improved-dark", label: "Dark — improved contrast", scheme: "dark" },
    { value: "maximum-dark", label: "Dark — maximum contrast", scheme: "dark" },
    { value: "contrast-light", label: "Light — high contrast", scheme: "light" },
    { value: "warm-light", label: "Warm light — low glare", scheme: "light" },
    { value: "original", label: "Dracula — adjusted contrast", scheme: "dark" }
  ];

  function themeDetails(value) {
    return themes.find(function (theme) {
      return theme.value === value;
    });
  }

  function readTheme() {
    try {
      var savedTheme = window.localStorage.getItem(storageKey);
      return themeDetails(savedTheme) ? savedTheme : defaultTheme;
    } catch (error) {
      return defaultTheme;
    }
  }

  function saveTheme(value) {
    try {
      window.localStorage.setItem(storageKey, value);
    } catch (error) {
      // The selector still works when browser storage is unavailable.
    }
  }

  function applyTheme(value) {
    var theme = themeDetails(value) || themeDetails(defaultTheme);
    var root = document.documentElement;

    root.setAttribute("data-color-theme", theme.value);
    root.setAttribute("data-bs-theme", theme.scheme);
    root.style.colorScheme = theme.scheme;

    return theme;
  }

  var currentTheme = readTheme();
  applyTheme(currentTheme);

  function addColorSelector() {
    var sidebar = document.querySelector("#sidebar > .p-4");

    if (!sidebar || document.getElementById("color-accessibility-select")) {
      return;
    }

    var container = document.createElement("div");
    container.className = "color-accessibility";
    container.setAttribute("role", "group");
    container.setAttribute("aria-labelledby", "color-accessibility-label");

    var label = document.createElement("label");
    label.id = "color-accessibility-label";
    label.setAttribute("for", "color-accessibility-select");
    label.textContent = "Color accessibility";

    var select = document.createElement("select");
    select.id = "color-accessibility-select";
    select.setAttribute("aria-describedby", "color-accessibility-hint");

    themes.forEach(function (theme) {
      var option = document.createElement("option");
      option.value = theme.value;
      option.textContent = theme.label;
      select.appendChild(option);
    });

    select.value = currentTheme;

    var hint = document.createElement("small");
    hint.id = "color-accessibility-hint";
    hint.className = "color-accessibility__hint";
    hint.textContent = ""; // Can add some subtext here if needed for guidance...

    var status = document.createElement("span");
    status.className = "visually-hidden";
    status.setAttribute("aria-live", "polite");

    select.addEventListener("change", function () {
      var selectedTheme = applyTheme(select.value);
      currentTheme = selectedTheme.value;
      saveTheme(currentTheme);
      status.textContent = selectedTheme.label + " colors applied.";
    });

    container.appendChild(label);
    container.appendChild(select);
    container.appendChild(hint);
    container.appendChild(status);

    var siteTitle = sidebar.querySelector(".drac-text-center");

    if (siteTitle) {
      siteTitle.insertAdjacentElement("afterend", container);
    } else {
      sidebar.insertBefore(container, sidebar.firstChild);
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== storageKey || !themeDetails(event.newValue)) {
      return;
    }

    currentTheme = event.newValue;
    applyTheme(currentTheme);

    var select = document.getElementById("color-accessibility-select");
    if (select) {
      select.value = currentTheme;
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addColorSelector);
  } else {
    addColorSelector();
  }
})();
