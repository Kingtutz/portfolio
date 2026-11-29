/**
 * Shows one project's full page when the URL hash names it (e.g. #darteye),
 * and the home view otherwise. Also adds the Previous / Next links at the
 * bottom of every project page.
 *
 * Each project page is an <article class="case" data-case="id" data-title="Name">.
 */
(function () {
  "use strict";

  const home = document.getElementById("home");
  const projectsView = document.getElementById("projects");
  if (!home || !projectsView) return;

  const cases = Array.from(projectsView.querySelectorAll(".case"));
  const ids = cases.map((c) => c.dataset.case);
  const siteTitle = document.title;
  let showingProject = false;

  /** Builds a Previous or Next link to another project. */
  function navLink(target, label) {
    const link = document.createElement("a");
    link.href = `#${target.dataset.case}`;

    const small = document.createElement("span");
    small.className = "label";
    small.textContent = label;

    const name = document.createElement("b");
    name.textContent = target.dataset.title;

    link.append(small, name);
    return link;
  }

  function addPrevNextLinks() {
    cases.forEach((current, i) => {
      const prev = cases[(i - 1 + cases.length) % cases.length];
      const next = cases[(i + 1) % cases.length];
      const nav = current.querySelector(".case-nav");
      if (nav) nav.replaceChildren(navLink(prev, "← Previous"), navLink(next, "Next →"));
    });
  }

  function showProject(index) {
    home.hidden = true;
    projectsView.hidden = false;
    cases.forEach((c, i) => {
      c.hidden = i !== index;
    });

    document.title = `${cases[index].dataset.title} · ${siteTitle}`;
    window.scrollTo(0, 0);

    // Move focus to the heading so screen readers announce the new page.
    const heading = cases[index].querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    showingProject = true;
  }

  function showHome(anchorId) {
    projectsView.hidden = true;
    home.hidden = false;
    document.title = siteTitle;

    const target = anchorId && document.getElementById(anchorId);
    if (target) target.scrollIntoView();
    else if (showingProject) window.scrollTo(0, 0);
    showingProject = false;
  }

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const index = ids.indexOf(id);
    if (index >= 0) showProject(index);
    else showHome(id);
  }

  addPrevNextLinks();
  window.addEventListener("hashchange", route);
  route();
})();
