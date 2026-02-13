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

Desktop (3 changes):
  1. Increased headline size (34px -> 38px) and added letter-spacing for a more
     authoritative, magazine-style feel.
  2. Increased whitespace: footer padding enlarged, line-height in article body
     raised from 1.62 to 1.72 for improved readability.
  3. More prominent hover/focus styling on nav links — gold-tinted background on
     hover with a visible focus-visible outline for accessibility.

Tablet (2 changes):
  1. Reduced h1 size to 28px to prevent text from dominating the tighter layout.
  2. Sidebar gains a warm background (#faf8f2), top border (gold accent), and
     rounded corners to visually distinguish it as a callout block now that it
     sits below the article rather than beside it.

Phone (3+ changes):
  1. Centered the main title (h1) and subtitle (.dek) for a clean mobile look.
  2. Increased tap-target size on all nav/drawer links (larger padding + font).
  3. Increased spacing between article sections (larger paragraph margins and
     section gaps) for easier scrolling/reading.
  4. Simplified sidebar styling (removed border-radius, tightened padding) for
     a cleaner, edge-to-edge mobile appearance.
  5. Reduced brand font size and navbar padding to save vertical space.


FIX LIST (addressed)
--------------------

1. Fixed page width: .page { width: 1100px } -> max-width: 1100px; width: 100%
2. Float sidebar replaced with flexbox; stacks to single column on tablet/phone.
3. Hardcoded image heights (180px, 140px) replaced with aspect-ratio + object-fit
   so images scale without distortion or overflow.
4. Inline <img width="150" height="100"> in page2.html: removed HTML attributes;
   CSS rule .article-body img ensures max-width:100% + height:auto scaling.
5. Two-column article (column-count: 2) collapses to column-count: 1 at the
   tablet breakpoint (768px) and remains single-column on phone.
