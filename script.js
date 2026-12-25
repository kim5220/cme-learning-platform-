(function () {
  'use strict';

  /* ---------- Data: add new resources here ---------- */
  var RESOURCES = [
    { id: 'math-algebra-basics', title: 'Algebra Basics: Expressions and Equations', category: 'school', subject: 'Mathematics', level: 'Class 8', type: 'Notes',
      description: 'Variables, simplification and solving linear equations, explained step by step with worked examples.',
      points: ['What variables and constants mean', 'Simplifying algebraic expressions', 'Solving one-step and two-step equations', 'Checking an answer by substitution'] },
    { id: 'math-triangles', title: 'Triangles and Their Properties', category: 'school', subject: 'Mathematics', level: 'Class 9', type: 'PDF Materials',
      description: 'A printable guide to triangle types, congruence rules and the angle-sum property.',
      points: ['Classifying triangles by sides and angles', 'Congruence rules: SSS, SAS, ASA', 'The angle-sum property', 'Practice diagrams for revision'] },
    { id: 'sci-light-reflection', title: 'Reflection of Light', category: 'school', subject: 'Science', level: 'Class 8', type: 'Educational Videos',
      description: 'A short visual lesson on plane mirrors, the laws of reflection and how images are formed.',
      points: ['The two laws of reflection', 'Image formation in a plane mirror', 'Real and virtual images', 'Everyday examples of reflection'] },
    { id: 'sci-cell-structure', title: 'Structure of the Cell', category: 'school', subject: 'Science', level: 'Class 9', type: 'Notes',
      description: 'The parts of a plant and animal cell, their functions and how they compare.',
      points: ['Cell membrane, nucleus and cytoplasm', 'Plant cell versus animal cell', 'Functions of cell organelles', 'Labelled diagram checklist'] },
    { id: 'eng-tenses', title: 'Tenses Practice Set', category: 'school', subject: 'English', level: 'Class 7', type: 'Practice Questions',
      description: 'Graded questions on present, past and future tenses, with answers for self-checking.',
      points: ['Simple present and present continuous', 'Simple past and past continuous', 'Future tense forms', 'Answer key with short explanations'] },
    { id: 'eng-comprehension', title: 'Reading Comprehension Skills', category: 'school', subject: 'English', level: 'Class 10', type: 'PDF Materials',
      description: 'Strategies for reading passages, answering inference questions and writing clear summaries.',
      points: ['Skimming and scanning a passage', 'Answering inference questions', 'Writing a short summary', 'Sample passages with model answers'] },
    { id: 'phy-kinematics', title: 'Kinematics: Motion in a Straight Line', category: 'jee-neet', subject: 'Physics', level: 'JEE', type: 'Notes',
      description: 'Displacement, velocity and acceleration with graphs and the standard equations of motion.',
      points: ['Displacement, distance, velocity and speed', 'Acceleration and its graphs', 'Equations of uniform acceleration', 'Common problem patterns'] },
    { id: 'phy-newton-laws', title: "Newton's Laws of Motion", category: 'jee-neet', subject: 'Physics', level: 'JEE', type: 'Educational Videos',
      description: 'A concept-first video lesson on force, inertia and the three laws, with free-body diagrams.',
      points: ['Inertia and the first law', 'Force and acceleration', 'Action and reaction pairs', 'Drawing free-body diagrams'] },
    { id: 'chem-mole-concept', title: 'Mole Concept and Stoichiometry', category: 'jee-neet', subject: 'Chemistry', level: 'JEE', type: 'Practice Questions',
      description: 'Practice questions on moles, molar mass and limiting reagents, with step-by-step solutions.',
      points: ['Converting between mass and moles', 'Percentage composition', 'Limiting reagent problems', 'Solutions for every question'] },
    { id: 'bio-genetics', title: 'Genetics and Inheritance', category: 'jee-neet', subject: 'Biology', level: 'NEET', type: 'PDF Materials',
      description: 'Mendel\u2019s laws, monohybrid and dihybrid crosses, and the basics of inheritance patterns.',
      points: ['Mendel\u2019s laws of inheritance', 'Monohybrid and dihybrid crosses', 'Punnett square practice', 'Key NEET-level terms'] },
    { id: 'bio-digestion', title: 'Human Physiology: Digestion', category: 'jee-neet', subject: 'Biology', level: 'NEET', type: 'Notes',
      description: 'The digestive system from mouth to intestine, with enzymes and absorption explained clearly.',
      points: ['Organs of the alimentary canal', 'Digestive enzymes and their action', 'Absorption in the small intestine', 'Diagram and summary table'] }
  ];

  var CATEGORY = { school: 'School Studies', 'jee-neet': 'JEE / NEET' };
  var PAGES = {
    school: { title: 'School Studies', route: 'school', by: 'subject', intro: 'Class-wise notes, worked examples and practice for Classes 7 to 10.' },
    'jee-neet': { title: 'JEE / NEET Preparation', route: 'jee-neet', by: 'subject', intro: 'Physics, Chemistry and Biology materials with practice resources for competitive exams.' },
    resources: { title: 'Study Resources', route: 'resources', by: 'type', intro: 'Notes, PDF materials, practice questions and educational videos in one place.' }
  };
  var BLURB = {
    Mathematics: 'Concepts, worked examples and practice.', Science: 'Experiments, diagrams and clear explanations.',
    English: 'Grammar, reading and writing skills.', Physics: 'Mechanics, laws and problem solving.',
    Chemistry: 'Concepts, reactions and numericals.', Biology: 'Diagrams, life processes and NEET-focused notes.',
    'Notes': 'Concise summaries of each topic.', 'PDF Materials': 'Printable study material for offline revision.',
    'Practice Questions': 'Graded questions with answers.', 'Educational Videos': 'Visual lessons to watch at your own pace.'
  };

  /* ---------- Helpers ---------- */
  var app = document.getElementById('app');
  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function unique(list) { return list.filter(function (v, i) { return list.indexOf(v) === i; }); }
  function options(label, list, selected) {
    return '<option value="">' + label + '</option>' + list.map(function (v) {
      return '<option' + (v === selected ? ' selected' : '') + '>' + esc(v) + '</option>';
    }).join('');
  }
  function findResource(id) {
    for (var i = 0; i < RESOURCES.length; i++) { if (RESOURCES[i].id === id) return RESOURCES[i]; }
    return null;
  }
  function resourceCard(r) {
    return '<article class="res-card" data-reveal>' +
      '<div class="res-meta"><span class="pill">' + esc(r.type) + '</span><span class="muted">' + esc(r.level) + '</span></div>' +
      '<h3>' + esc(r.title) + '</h3><p>' + esc(r.description) + '</p>' +
      '<div class="res-foot"><span class="subject">' + esc(r.subject) + '</span>' +
      '<a class="text-link" href="#/resource/' + encodeURIComponent(r.id) + '">View details</a></div></article>';
  }

  /* ---------- Views: each returns { title, html, init? } ---------- */
  function homeView() {
    var cats = [
      { t: 'School Studies', d: 'Mathematics, Science and English with class-wise resources.', h: '#/school' },
      { t: 'JEE / NEET', d: 'Physics, Chemistry and Biology with preparation materials and practice.', h: '#/jee-neet' },
      { t: 'Study Resources', d: 'Notes, PDF materials, practice questions and educational videos.', h: '#/resources' }
    ];
    var html =
      '<section class="hero"><div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">Concept Made Easy Classes</p>' +
          '<h1>Welcome to Concept Made Easy</h1>' +
          '<p class="lead">Your journey towards smarter learning starts here.</p>' +
          '<div class="hero-actions"><a class="btn btn-gold" href="#/resources">Explore Resources</a>' +
          '<a class="btn btn-ghost" href="#/about">About CME</a></div>' +
        '</div>' +
        '<div class="hero-art" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span>' +
          '<div class="monogram"><span class="mono-cme">CME</span><span class="mono-tag">Making Learning Simple.</span></div>' +
        '</div>' +
      '</div></section>' +
      '<section class="section"><div class="container"><div class="grid grid-3">' +
        cats.map(function (c) {
          return '<a class="cat-card big" href="' + c.h + '" data-reveal><h3>' + c.t + '</h3><p>' + c.d + '</p>' +
            '<span class="text-link">Open</span></a>';
        }).join('') +
      '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' +
        '<div class="head-row"><h2>Featured resources</h2><a class="text-link" href="#/resources">View all</a></div>' +
        '<div class="grid grid-cards">' + RESOURCES.slice(0, 3).map(resourceCard).join('') + '</div>' +
      '</div></section>' +
      '<section class="section about-band"><div class="container split">' +
        '<div><h2>About CME</h2><p>Concept Made Easy Classes helps students understand concepts clearly, from school subjects to competitive exams.</p></div>' +
        '<a class="btn btn-gold" href="#/about">Read more</a>' +
      '</div></section>';
    return { title: 'Home', html: html };
  }

  function categoryView(key, preset) {
    var page = PAGES[key];
    var pool = key === 'resources' ? RESOURCES : RESOURCES.filter(function (r) { return r.category === key; });
    var subjects = unique(pool.map(function (r) { return r.subject; }));
    var types = unique(pool.map(function (r) { return r.type; }));
    var levels = unique(pool.map(function (r) { return r.level; }));
    var cardItems = page.by === 'type' ? types : subjects;
    var initSubject = subjects.indexOf(preset) > -1 ? preset : '';
    var initType = types.indexOf(preset) > -1 ? preset : '';

    var cards = cardItems.map(function (item) {
      return '<a class="cat-card" href="#/' + page.route + '/' + encodeURIComponent(item) + '" data-reveal>' +
        '<h3>' + esc(item) + '</h3><p>' + esc(BLURB[item] || '') + '</p><span class="text-link">Browse</span></a>';
    }).join('');

    var html =
      '<section class="page-head"><div class="container">' +
        '<button class="back-btn" type="button" data-back>Back</button>' +
        '<h1>' + esc(page.title) + '</h1><p class="lead">' + esc(page.intro) + '</p>' +
      '</div></section>' +
      '<section class="section"><div class="container"><div class="grid grid-cards">' + cards + '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' +
        '<h2>Browse resources</h2>' +
        '<div class="filters" role="search">' +
          '<label class="field field-search"><span class="sr-only">Search resources</span>' +
            '<input type="search" id="fSearch" placeholder="Search by title, topic or subject"></label>' +
          '<label class="field"><span class="sr-only">Subject</span><select id="fSubject">' + options('All subjects', subjects, initSubject) + '</select></label>' +
          '<label class="field"><span class="sr-only">Type</span><select id="fType">' + options('All types', types, initType) + '</select></label>' +
          '<label class="field"><span class="sr-only">Level</span><select id="fLevel">' + options('All levels', levels, '') + '</select></label>' +
        '</div>' +
        '<p class="count" id="fCount" aria-live="polite"></p>' +
        '<div class="grid grid-cards" id="fResults"></div>' +
      '</div></section>';

    function update() {
      var q = $('#fSearch').value.trim().toLowerCase();
      var s = $('#fSubject').value, t = $('#fType').value, l = $('#fLevel').value;
      var list = pool.filter(function (r) {
        var text = (r.title + ' ' + r.subject + ' ' + r.description + ' ' + r.type + ' ' + r.level).toLowerCase();
        return (!q || text.indexOf(q) > -1) && (!s || r.subject === s) && (!t || r.type === t) && (!l || r.level === l);
      });
      $('#fResults').innerHTML = list.length ? list.map(resourceCard).join('') :
        '<p class="empty">No resources match these filters. Clear a filter or try a shorter search.</p>';
      $('#fCount').textContent = list.length + (list.length === 1 ? ' resource' : ' resources') + ' shown';
      bindReveal();
    }

    return {
      title: page.title,
      html: html,
      init: function () {
        ['fSearch', 'fSubject', 'fType', 'fLevel'].forEach(function (id) {
          $('#' + id).addEventListener(id === 'fSearch' ? 'input' : 'change', update);
        });
        update();
      }
    };
  }

  function resourceView(r) {
    var html =
      '<section class="page-head"><div class="container">' +
        '<button class="back-btn" type="button" data-back>Back</button>' +
        '<p class="eyebrow">' + esc(CATEGORY[r.category]) + ' / ' + esc(r.subject) + '</p>' +
        '<h1>' + esc(r.title) + '</h1>' +
      '</div></section>' +
      '<section class="section"><div class="container detail">' +
        '<article class="panel">' +
          '<h2>Description</h2><p>' + esc(r.description) + '</p>' +
          '<button class="btn btn-gold" type="button" data-toggle-reader aria-expanded="false" aria-controls="reader">Open Resource</button>' +
          '<div class="reader" id="reader" hidden>' +
            '<p class="reader-note">Sample study outline. Full materials will be added by the CME team.</p>' +
            '<ol>' + r.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
          '</div>' +
        '</article>' +
        '<aside class="panel side">' +
          '<dl>' +
            '<dt>Subject</dt><dd>' + esc(r.subject) + '</dd>' +
            '<dt>Category</dt><dd>' + esc(CATEGORY[r.category]) + '</dd>' +
            '<dt>Resource type</dt><dd>' + esc(r.type) + '</dd>' +
            '<dt>Level</dt><dd>' + esc(r.level) + '</dd>' +
          '</dl>' +
          '<a class="btn btn-outline" href="#/resources">Browse all resources</a>' +
        '</aside>' +
      '</div></section>';
    return { title: r.title, html: html };
  }

  function aboutView() {
    var cards = [
      ['Our mission', 'To explain every concept in a clear, step-by-step way so students understand the reasoning, not just the answer.'],
      ['Our approach', 'Topics are organised by subject, class and exam so students can find the right material quickly.'],
      ['Our promise', 'Learning should feel simple. Each resource is designed to be read, practised and revised with confidence.']
    ];
    var html =
      '<section class="page-head"><div class="container">' +
        '<button class="back-btn" type="button" data-back>Back</button>' +
        '<h1>About Concept Made Easy Classes</h1><p class="lead">Making Learning Simple.</p>' +
      '</div></section>' +
      '<section class="section"><div class="container narrow">' +
        '<p>Concept Made Easy Classes (CME) is an educational platform for school students and for those preparing for competitive entrance exams. ' +
        'The website brings notes, PDF materials, practice questions and educational videos together in one organised place.</p>' +
      '</div></section>' +
      '<section class="section section-alt"><div class="container"><div class="grid grid-3">' +
        cards.map(function (c) {
          return '<article class="info-card" data-reveal><h3>' + c[0] + '</h3><p>' + c[1] + '</p></article>';
        }).join('') +
      '</div></div></section>' +
      '<section class="section"><div class="container narrow cta"><h2>Start with a resource</h2>' +
        '<a class="btn btn-gold" href="#/resources">Explore Resources</a></div></section>';
    return { title: 'About CME', html: html };
  }

  function notFoundView() {
    return {
      title: 'Page not found',
      html: '<section class="page-head"><div class="container"><h1>Page not found</h1>' +
        '<p class="lead">This page does not exist. Use the menu above to find what you need.</p>' +
        '<a class="btn btn-gold" href="#/home">Go to home</a></div></section>'
    };
  }

  var VIEWS = {
    home: homeView,
    school: function (arg) { return categoryView('school', arg); },
    'jee-neet': function (arg) { return categoryView('jee-neet', arg); },
    resources: function (arg) { return categoryView('resources', arg); },
    about: aboutView
  };

  /* ---------- Routing ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    return { name: parts[0] || 'home', arg: parts[1] ? decodeURIComponent(parts[1]) : '' };
  }

  function render() {
    var r = route(), view, active = r.name;
    if (r.name === 'resource') {
      var res = findResource(r.arg);
      view = res ? resourceView(res) : notFoundView();
      active = 'resources';
    } else if (VIEWS[r.name]) {
      view = VIEWS[r.name](r.arg);
    } else {
      view = notFoundView();
      active = '';
    }
    app.innerHTML = '<div class="view">' + view.html + '</div>';
    markActive(active);
    document.title = view.title + ' | Concept Made Easy';
    window.scrollTo(0, 0);
    if (view.init) view.init();
    bindReveal();
    app.focus({ preventScroll: true });
  }

  function markActive(name) {
    var links = document.querySelectorAll('[data-route]');
    for (var i = 0; i < links.length; i++) {
      var on = links[i].getAttribute('data-route') === name;
      links[i].classList.toggle('active', on);
      if (on) links[i].setAttribute('aria-current', 'page'); else links[i].removeAttribute('aria-current');
    }
  }

  /* ---------- Scroll reveal ---------- */
  var observer = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 }) : null;

  function bindReveal() {
    var els = app.querySelectorAll('[data-reveal]:not(.is-visible)');
    for (var i = 0; i < els.length; i++) {
      if (observer) observer.observe(els[i]); else els[i].classList.add('is-visible');
    }
  }

  /* ---------- Mobile menu ---------- */
  function setupMenu() {
    var toggle = $('#menuToggle'), nav = $('#mainNav');
    function setOpen(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Global clicks: back buttons and resource reader ---------- */
  document.addEventListener('click', function (e) {
    var back = e.target.closest('[data-back]');
    if (back) {
      e.preventDefault();
      if (window.history.length > 1) window.history.back(); else location.hash = '#/home';
      return;
    }
    var toggle = e.target.closest('[data-toggle-reader]');
    if (toggle) {
      var reader = $('#reader');
      var opening = reader.hidden;
      reader.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.textContent = opening ? 'Close Resource' : 'Open Resource';
    }
  });

  /* ---------- Init ---------- */
  window.addEventListener('hashchange', render);
  document.getElementById('year').textContent = new Date().getFullYear();
  setupMenu();
  if (!location.hash) location.hash = '#/home';
  render();
})();
