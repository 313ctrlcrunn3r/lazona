/**
 * Table of Contents for La Zona Rivista articles
 * Auto-generates from h2/h3 in .prose, sticky on desktop, collapsible on mobile
 */
(function() {
  'use strict';

  // Create TOC element
  function createToc() {
    var tocContainer = document.querySelector('.toc-container');
    if (!tocContainer) return;

    var prose = document.querySelector('.prose');
    if (!prose) {
      tocContainer.style.display = 'none';
      return;
    }

    var headings = prose.querySelectorAll('h2, h3');
    if (headings.length === 0) {
      tocContainer.style.display = 'none';
      return;
    }

    // Ensure headings have IDs
    headings.forEach(function(heading, index) {
      if (!heading.id) {
        // Generate ID from text content
        var text = heading.textContent.trim().toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
        heading.id = text || 'heading-' + index;
      }
    });

    // Build TOC HTML
    var tocHtml = '<nav class="toc" aria-label="Indice">';
    tocHtml += '<button class="toc-toggle" type="button" aria-expanded="false" aria-controls="toc-list">';
    tocHtml += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    tocHtml += '<span>Indice</span></button>';
    tocHtml += '<ul id="toc-list" class="toc-list">';

    var h2Open = false;

    headings.forEach(function(heading) {
      var level = heading.tagName.toLowerCase();
      var text = heading.textContent.trim();
      var id = heading.id;

      if (level === 'h2') {
        if (h2Open) tocHtml += '</ul></li>'; // close previous h2 item + its sublist
        tocHtml += '<li class="toc-item toc-h2"><a href="#' + id + '">' + text + '</a><ul class="toc-sublist">';
        h2Open = true;
      } else if (level === 'h3') {
        if (!h2Open) {
          tocHtml += '<li class="toc-item toc-h3"><a href="#' + id + '">' + text + '</a></li>';
          return;
        }
        tocHtml += '<li class="toc-item toc-h3"><a href="#' + id + '">' + text + '</a></li>';
      }
    });

    if (h2Open) tocHtml += '</ul></li>';
    tocHtml += '</ul></nav>';

    tocContainer.innerHTML = tocHtml;

    // Desktop users always see the list; mobile users get a collapsed toggle.
    var list = tocContainer.querySelector('.toc-list');
    if (list && window.matchMedia('(min-width: 861px)').matches) {
      list.hidden = false;
      var tog = tocContainer.querySelector('.toc-toggle');
      if (tog) tog.setAttribute('aria-expanded', 'true');
    } else if (list) {
      list.hidden = true;
    }

    // Initialize toggle functionality
    initTocToggle();

    // Highlight active heading on scroll
    initScrollSpy(headings);
  }

  // Initialize TOC toggle (mobile collapsible)
  function initTocToggle() {
    var toggle = document.querySelector('.toc-toggle');
    var list = document.querySelector('.toc-list');
    if (!toggle || !list) return;

    toggle.addEventListener('click', function() {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      list.hidden = expanded;
    });

    // Close on link click (mobile)
    list.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        if (window.matchMedia('(max-width: 860px)').matches) {
          toggle.setAttribute('aria-expanded', 'false');
          list.hidden = true;
        }
      });
    });
  }

  // Scroll spy to highlight active heading
  function initScrollSpy(headings) {
    var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
    if (tocLinks.length === 0) return;

    var observerOptions = {
      rootMargin: '-100px 0px -66% 0px',
      threshold: 0
    };

    var headingMap = {};
    headings.forEach(function(h) {
      headingMap[h.id] = h;
    });

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        var id = entry.target.id;
        var link = document.querySelector('.toc a[href="#' + id + '"]');
        if (link) {
          if (entry.isIntersecting) {
            document.querySelectorAll('.toc a').forEach(function(l) {
              l.classList.remove('toc-active');
            });
            link.classList.add('toc-active');
          }
        }
      });
    }, observerOptions);

    headings.forEach(function(h) {
      observer.observe(h);
    });

    // Smooth scroll for TOC links
    tocLinks.forEach(function(link) {
      link.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          var target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            history.pushState(null, '', href);
          }
        }
      });
    });
  }

  // Initialize
  function init() {
    // Small delay to ensure prose content is rendered
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        setTimeout(createToc, 0);
      });
    } else {
      setTimeout(createToc, 0);
    }
  }

  init();
})();