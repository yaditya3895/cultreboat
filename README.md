# cultreboat
What I improved
1. Easier navigation
One menu on every page, with a Menu button on phones and links in a row on desktop.
The current page is highlighted in the menu.
A button at the end of the About page takes the visitor to the Contact page. The original About page ends without a next step.
Social links (Instagram, LinkedIn, Facebook) are the same everywhere, shown as icons in the footer and with names on the Contact page.
2. Clear structure
One main heading (<h1>) per page, then sections (<h2>) and steps (<h3>).
Semantic HTML: header, nav, section, footer.
No repeated blocks: one headline and one office box on the Contact page.
Simple code: one CSS file with colour variables, and one small JS file.
Descriptive alt text on images and aria-label on icon links.
3. Content re-arrangement
About page order: headline and key numbers (10+ years, 50+ brands), then team photos, then "How we work" (4 steps), then a contact button.
Contact page order: short headline, then the office details and social links next to the form.
Text is shorter and repeated lines are removed, so a visitor understands the company quickly.
Responsive design

Mobile-first CSS. The base styles are for phones. One @media (min-width: 800px) block adds the desktop menu and the 3-column photo grid.
