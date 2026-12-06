# Orbit Admin – Responsive Dashboard

A responsive admin dashboard built with HTML and CSS, with a small amount of JavaScript for the profile settings.

## Features
- Sidebar navigation with active, hover and badge states
- Header with search bar, notification bell and profile
- Summary cards: revenue, orders, customers, conversion rate
- Statistics: weekly revenue bar chart, traffic sources donut chart, sales goal progress bar
- Recent orders table with status badges
- Recent activity feed
- Footer with links
- **Download report** button that exports the orders as a CSV file
- **Account settings** popup to change the display name and role

## CSS concepts used
- Selectors, CSS variables, typography, colors, borders, shadows, box model
- Flexbox for the sidebar, header, cards, activity list and footer
- CSS Grid for the page layout, summary cards and two-column sections
- Advanced Grid: `repeat()`, `auto-fit` and `minmax()`
- Responsive design with media queries for desktop, tablet and mobile
- Transitions and transforms (`translateX`, `translateY`, `scale`, `rotate`) on hover
- `@keyframes` animations: cards fade in, bars grow, progress bar fills, notification dot pulses
- CSS-only mobile menu (hidden checkbox) and settings popup (`:target`)

## Responsive behaviour
| Screen | Layout |
|---|---|
| Desktop | Full sidebar, multi-column grids |
| Tablet (up to 1100px) | Narrower sidebar, sections stack |
| Mobile (up to 820px) | Sidebar becomes a slide-in menu |
| Small phones (up to 560px) | Cards stack, table scrolls inside its own box |

