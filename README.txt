Responsive Homework — README
==============================

BREAKPOINTS
-----------

1. Tablet: max-width: 768px
   At 768px the two-column article text becomes too narrow to read comfortably,
   and the 300px sidebar crowds the article into a cramped strip. Stacking to a
   single column at this width gives each element full breathing room.

2. Phone: max-width: 480px
   At 480px the navbar links wrap awkwardly into multiple rows, images need
   full-width treatment, and tap targets must be enlarged for touch. This is
   also where the hamburger + off-canvas drawer replaces the inline nav links.


DESIGN CHANGES
--------------

Desktop (above 768px):
  1. Two-column layout with sidebar on the left and article on the right,
     using flexbox. Nav links are right-aligned in the navbar.
  2. Increased headline size (38px) with letter-spacing for a magazine-style feel.
     Article body uses two-column text (column-count: 2) with a column rule.
  3. Increased line-height (1.72) and footer padding for improved readability.
  4. Hover/focus styling on nav links with gold-tinted background and
     focus-visible outlines for accessibility.
  5. Active page indicator (gold underline) on the current page's nav link.

Tablet (481px–768px):
  1. Layout stacks to a single column — sidebar appears above the article.
  2. Article body collapses from two-column to single-column text.
  3. Reduced h1 size to 28px to prevent text from dominating the tighter layout.
  4. Sidebar gains a warm background (#faf8f2), bottom border (gold accent), and
     rounded corners to visually distinguish it as a callout block.
  5. Reduced header, content, and footer padding to reclaim horizontal space.

Phone (480px and below):
  1. Hamburger button replaces inline nav links; off-canvas drawer slides in
     from the right with a dark overlay backdrop.
  2. Drawer includes a close button, closes on overlay click and Escape key,
     and locks body scroll (overflow: hidden) while open.
  3. Centered the main title (h1) and subtitle (.dek) for a clean mobile look.
  4. Increased tap-target size on all nav/drawer links (larger padding + font).
  5. Increased spacing between article sections (larger paragraph margins and
     section gaps) for easier scrolling/reading.
  6. Simplified sidebar styling (removed border-radius, tightened padding) for
     a cleaner, edge-to-edge mobile appearance.
  7. Reduced brand font size and navbar padding to save vertical space.


FILES INCLUDED
--------------
  - index.html, page2.html, page3.html  (all include hamburger + drawer markup)
  - styles.css                           (single shared stylesheet, all breakpoints)
  - menu.js                              (off-canvas drawer toggle logic)
  - images/                              (all article images)
  - README.txt                           (this file)


FIX LIST (responsive issues addressed)
---------------------------------------

1. Fixed page width: .page { width: 1100px } -> max-width: 1100px; width: 100%
2. Float sidebar replaced with flexbox; stacks to single column on tablet/phone.
3. Hardcoded image heights (180px, 140px) replaced with aspect-ratio + object-fit
   so images scale without distortion or overflow.
4. Inline <img width="150" height="100"> in page2.html: removed HTML attributes;
   CSS rule .article-body img ensures max-width:100% + height:auto scaling.
5. Two-column article (column-count: 2) collapses to column-count: 1 at the
   tablet breakpoint (768px) and remains single-column on phone.
6. Image paths fixed from absolute (/images/) to relative (images/) so they
   load correctly when opened directly in a browser.
