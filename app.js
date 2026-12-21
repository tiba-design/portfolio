/* ===============================================================
   Renders the page from projects.js.
   You do not need to edit this file to add work.
   =============================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var profile = data.profile || {};
  var about = data.about || {};
  var contact = data.contact || {};

  var PH = {
    tagline: "Add a one-line tagline about your design work.",
    projectTitle: "Project title",
    projectDescription: "One or two lines about the project: the brief, what you designed, and what came of it.",
    progressTitle: "Project title",
    progressStatus: "In progress",
    progressNote: "What is done so far, and what comes next.",
    about: [
      "Write a short paragraph about yourself: what you design, how you work, and what you are looking for.",
      "A second short paragraph: your background, the tools you use, or the kind of projects you enjoy most."
    ],
    email: "your@email.com"
  };

  function clean(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* Put a value in a node, or a muted placeholder when the value is empty. */
  function fill(node, value, fallback) {
    if (!node) return;
    node.textContent = "";
    var text = clean(value);
    if (text) {
      node.textContent = text;
      return;
    }
    if (!fallback) return;
    var span = el("span", "ph", fallback);
    node.appendChild(span);
  }

  /* Name and tagline */
  var name = clean(profile.name) || "Alaa Ali";
  var nameNodes = document.querySelectorAll("[data-name]");
  for (var i = 0; i < nameNodes.length; i++) nameNodes[i].textContent = name;

  fill(document.querySelector("[data-tagline]"), profile.tagline, PH.tagline);
  document.title = clean(profile.siteTitle) || name + " · Design Portfolio";

  /* Work grid */
  var grid = document.getElementById("work-grid");
  var projects = Array.isArray(data.projects) ? data.projects : [];

  if (grid) {
   Renders the page from projects.js.
   You do not need to edit this file to add work.
   =============================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var profile = data.profile || {};
  var about = data.about || {};
  var contact = data.contact || {};

  var PH = {
    tagline: "Add a one-line tagline about your design work.",
    projectTitle: "Project title",
    projectDescription: "One or two lines about the project: the brief, what you designed, and what came of it.",
    progressTitle: "Project title",
    progressStatus: "In progress",
    progressNote: "What is done so far, and what comes next.",
    about: [
      "Write a short paragraph about yourself: what you design, how you work, and what you are looking for.",
      "A second short paragraph: your background, the tools you use, or the kind of projects you enjoy most."
    ],
    email: "your@email.com"
  };

  function clean(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* Hide a section and its nav link when it has no real content. */
   Renders the page from projects.js.
   You do not need to edit this file to add work.
   =============================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var profile = data.profile || {};
  var about = data.about || {};
  var contact = data.contact || {};

  var PH = {
    tagline: "Add a one-line tagline about your design work.",
    projectTitle: "Project title",
    projectDescription: "One or two lines about the project: the brief, what you designed, and what came of it.",
    progressTitle: "Project title",
    progressStatus: "In progress",
    progressNote: "What is done so far, and what comes next.",
    about: [
      "Write a short paragraph about yourself: what you design, how you work, and what you are looking for.",
      "A second short paragraph: your background, the tools you use, or the kind of projects you enjoy most."
    ],
    email: "your@email.com"
  };

  function clean(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
   Renders the page from projects.js.
   You do not need to edit this file to add work.
   =============================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var profile = data.profile || {};
  var about = data.about || {};
  var contact = data.contact || {};

  var PH = {
    tagline: "Add a one-line tagline about your design work.",
    projectTitle: "Project title",
    projectDescription: "One or two lines about the project: the brief, what you designed, and what came of it.",
    progressTitle: "Project title",
    progressStatus: "In progress",
    progressNote: "What is done so far, and what comes next.",
    about: [
      "Write a short paragraph about yourself: what you design, how you work, and what you are looking for.",
      "A second short paragraph: your background, the tools you use, or the kind of projects you enjoy most."
    ],
    email: "your@email.com"
  };

  function clean(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* Hide a section and its nav link when it has no real content. */
  function hideSection(id) {
    var section = document.getElementById(id);
    if (section) section.hidden = true;
    var link = document.querySelector('.site-nav a[href="#' + id + '"]');
    if (link && link.parentElement) link.parentElement.hidden = true;
  }

  /* Put a value in a node, or a muted placeholder when the value is empty. */
  function fill(node, value, fallback) {
    if (!node) return;
    node.textContent = "";
    var text = clean(value);
    if (text) {
      node.textContent = text;
      return;
    }
    if (!fallback) return;
    var span = el("span", "ph", fallback);
    node.appendChild(span);
  }

  /* Name and tagline */
  var name = clean(profile.name) || "Alaa Ali";
  var nameNodes = document.querySelectorAll("[data-name]");
  for (var i = 0; i < nameNodes.length; i++) nameNodes[i].textContent = name;

  fill(document.querySelector("[data-tagline]"), profile.tagline, PH.tagline);
  document.title = clean(profile.siteTitle) || name + " · Design Portfolio";

  /* Work grid */
  var grid = document.getElementById("work-grid");
  var projects = Array.isArray(data.projects) ? data.projects : [];

  if (grid) {
    if (!projects.length) {
      grid.appendChild(el("p", "ph", "No projects yet. Add one in projects.js."));
    }

    projects.forEach(function (project, index) {
      project = project || {};
      var title = clean(project.title);
      var link = clean(project.link);
      var cover = clean(project.cover);

      var card = el("article", "card");

      var media = el("div", "card-media");
      if (cover) {
        var img = el("img");
        img.src = cover;
        img.alt = title ? title + " cover image" : "Project cover image";
        img.loading = "lazy";
        img.decoding = "async";
        media.appendChild(img);
      } else {
        media.className = "card-media is-empty";
        media.appendChild(el("span", "cover-index", ("0" + (index + 1)).slice(-2)));
      }
      card.appendChild(media);

      var body = el("div", "card-body");

      var heading = el("h3");
      if (link) {
        var titleLink = el("a");
        titleLink.href = link;
        titleLink.rel = "noopener";
        fill(titleLink, project.title, PH.projectTitle);
        heading.appendChild(titleLink);
      } else {
        fill(heading, project.title, PH.projectTitle);
      }
      body.appendChild(heading);

      var meta = [clean(project.category), clean(project.year)].filter(Boolean);
      if (meta.length) body.appendChild(el("p", "card-meta", meta.join(" · ")));

      var description = el("p", "card-desc");
      fill(description, project.description, PH.projectDescription);
      body.appendChild(description);

      if (link) {
        var foot = el("div", "card-foot");
        var view = el("a", "card-link", "View project");
        view.href = link;
        view.rel = "noopener";
        foot.appendChild(view);
        body.appendChild(foot);
      }

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* Islamic Reminder Series */
  var reminderGrid = document.getElementById("reminder-grid");
  var reminders = (data.reminders && Array.isArray(data.reminders.items)) ? data.reminders.items.filter(function (item) {
    return item && clean(item.image);
  }) : [];

  if (reminderGrid) {
    if (!reminders.length) {
      hideSection("reminders");
    } else {
      var reminderSection = document.getElementById("reminders");
      if (reminderSection) reminderSection.hidden = false;
      var reminderNav = document.querySelector('.site-nav a[href="#reminders"]');
      if (reminderNav && reminderNav.parentElement) reminderNav.parentElement.hidden = false;

      reminders.forEach(function (item) {
        var figure = document.createElement("figure");
        figure.className = "reminder";

        var image = document.createElement("img");
        image.src = clean(item.image);
        image.alt = clean(item.title) || "Reminder poster";
        image.loading = "lazy";
        figure.appendChild(image);

        var caption = document.createElement("figcaption");
        if (clean(item.title)) caption.appendChild(el("h3", null, clean(item.title)));
        if (clean(item.note)) caption.appendChild(el("p", null, clean(item.note)));
        figure.appendChild(caption);

        reminderGrid.appendChild(figure);
      });
    }
  }

  /* Projects in progress */
  var list = document.getElementById("progress-list");
  var running = (Array.isArray(data.inProgress) ? data.inProgress : []).filter(function (item) {
    item = item || {};
    return clean(item.title) || clean(item.note);
  });

  if (!running.length) hideSection("projects");

  if (list) {
    running.forEach(function (item) {
      item = item || {};
      var row = el("li", "progress-item");

      var heading = el("h3");
      fill(heading, item.title, PH.progressTitle);
      row.appendChild(heading);

      var note = el("p", "progress-note");
      fill(note, item.note, PH.progressNote);
      row.appendChild(note);

      var status = el("div", "progress-status");
      var chip = el("span", "chip");
      fill(chip, item.status, PH.progressStatus);
      status.appendChild(chip);

      if (clean(item.updated)) {
        status.appendChild(el("p", "progress-updated", clean(item.updated)));
      }

      row.appendChild(status);
      list.appendChild(row);
    });
  }

  /* About */
  var aboutBody = document.getElementById("about-body");
  if (aboutBody) {
    var paragraphs = (Array.isArray(about.paragraphs) ? about.paragraphs : []).filter(function (text) {
      return clean(text);
    });
    if (!paragraphs.length) hideSection("about");
    paragraphs.forEach(function (text) {
      var paragraph = el("p");
      fill(paragraph, text, "");
      aboutBody.appendChild(paragraph);
    });
  }

  /* Contact */
  var contactBody = document.getElementById("contact-body");
  if (contactBody) {
    var email = clean(contact.email);
    if (email) {
      var emailLink = el("a", "contact-email", email);
      emailLink.href = "mailto:" + email;
      contactBody.appendChild(emailLink);
    } else {
      contactBody.appendChild(el("p", "contact-email ph", PH.email));
    }

    var links = Array.isArray(contact.links) ? contact.links : [];
    var usable = links.filter(function (item) {
      return item && clean(item.url) && clean(item.label);
    });

    if (usable.length) {
      var linkList = el("ul", "contact-links");
      usable.forEach(function (item) {
        var li = el("li");
        var a = el("a", null, clean(item.label));
        a.href = clean(item.url);
        a.rel = "noopener";
        a.target = "_blank";
        li.appendChild(a);
        linkList.appendChild(li);
      });
      contactBody.appendChild(linkList);
    }
  }

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
