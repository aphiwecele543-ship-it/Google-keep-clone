# Google-keep-clone

A lightweight, responsive front-end clone of Google Keep built with vanilla HTML, CSS, and JavaScript. This application allows users to quickly capture, display, and persist notes directly in the browser using `localStorage`.

## Features

* **Expandable Note Input:** Clicking the compact "Take a note" bar smoothly expands into a full note editor with fields for both a **Title** and **Note Body**, automatically focusing the cursor for immediate typing.
* **Auto-Collapse & Reset:** Clicking the close button or clicking anywhere outside the note container collapses the editor and clears the input fields.
* **Persistent Storage:** Notes are automatically saved to the browser's `localStorage` and dynamically reloaded when the page is refreshed.
* **Empty Note Validation:** Prevents blank or whitespace-only notes from cluttering the note grid.
* **Google Keep UI & Iconography:** Styled with Google Material Symbols Outlined and SVG assets to replicate the familiar Keep interface, including a top navigation bar, sidebar menu, and note action toolbars (pin, color palette, reminders, collaborators, image, archive, and more).

## Technologies Used

* **HTML5** – Semantic layout for the header, sidebar navigation, expandable input box, and note grid.
* **CSS3** – Custom styling and Flexbox layout (`styles.css` & custom `@font-face` Material Symbols).
* **Vanilla JavaScript (ES6+)** – DOM manipulation, event handling, and `localStorage` state management.

## Project Structure

```text
├── index.html          # Main HTML structure
├── styles.css          # Application styling and layout rules
├── script.js           # Note creation, state toggling, and localStorage logic
├── Visuals/            # Local SVG icons for navigation and note actions
└── README.md           # Project documentation
```

## Getting Started

No build tools, package managers, or backend servers are required to run this project.

1. **Clone or download** this repository to your local machine:
   ```bash
   git clone https://github.com
   ```
2. **Navigate** into the project folder:
   ```bash
   cd google-keep-clone
   ```
3. **Open `index.html`** directly in any modern web browser (or launch it using the VS Code **Live Server** extension).

## Future Improvements

* Add functionality to **delete**, **edit**, and **archive** existing notes.
* Implement **pinning** to keep important notes at the top of the grid.
* Enable real-time **search filtering** via the top search bar.
* Add background **color customization** using the palette icon.
