(function () {
  "use strict";

  var storagePrefix = "toontowndoc:checklist-progress:";

  function readProgress(storageKey) {
    try {
      var saved = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved)
        ? saved
        : {};
    } catch (error) {
      return {};
    }
  }

  function writeProgress(storageKey, progress) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (error) {
      // The checkbox remains usable when browser storage is unavailable.
    }
  }

  function taskText(checkbox) {
    var item = checkbox.closest(".task-list-item");
    return item ? item.textContent.trim().replace(/\s+/g, " ") : "Checklist item";
  }

  function restoreChecklists() {
    var checkboxes = document.querySelectorAll(
      '.task-list input[type="checkbox"]'
    );

    if (!checkboxes.length) {
      return;
    }

    var storageKey = storagePrefix + window.location.pathname;
    var progress = readProgress(storageKey);
    var duplicateCounts = {};

    checkboxes.forEach(function (checkbox) {
      var label = taskText(checkbox);
      var occurrence = duplicateCounts[label] || 0;
      var taskKey = label + "::" + occurrence;
      duplicateCounts[label] = occurrence + 1;

      checkbox.setAttribute("aria-label", label);

      if (typeof progress[taskKey] === "boolean") {
        checkbox.checked = progress[taskKey];
      }

      checkbox.addEventListener("change", function () {
        progress[taskKey] = checkbox.checked;
        writeProgress(storageKey, progress);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", restoreChecklists);
  } else {
    restoreChecklists();
  }
})();
