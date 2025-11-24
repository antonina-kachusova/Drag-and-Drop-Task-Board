# 📋 Drag & Drop Task Board
Live Site URL: https://antonina-kachusova.github.io/Drag-and-Drop-Task-Board/
A simple and intuitive task board built using HTML, CSS, and Vanilla JavaScript. This project allows users to create tasks and organize them using drag-and-drop functionality across three columns: **Start**, **Progress**, and **Done**.

![Drag & Drop Task Board — Demo](demo/demo.gif)

## Features
- Add tasks via input form
- Delete tasks with a single click
- Drag-and-drop support to move tasks between columns
- Persistent storage using `localStorage` to save tasks across sessions
- Visual drag feedback with hover and hold states

## What I Learned
This project helped me understand and practice several important web development concepts:

- **DOM Manipulation**: Creating, modifying, and removing elements dynamically.
- **Drag & Drop API**: Handling events like `dragstart`, `dragover`, `drop`, and managing drag state.
- **Event Handling**: Managing events for form submission, button clicks, and drag events.
- **CSS Styling**: Styling a responsive and visually intuitive task board layout.
- **Local Storage**: Saving and loading user data (tasks) persistently using `localStorage`.

## Technologies Used
- **HTML5** — For semantic structure
- **CSS3** — For layout and responsive design
- **JavaScript (Vanilla)** — For dynamic interactivity and logic

## Project Structure
- `index.html` — Main HTML structure  
- `styles.css` — Styling for the board and drag states  
- `app.js` — All task and drag logic  
- `demo.gif` — Demo animation of the app in action  

## How to Use

1. Open `index.html` in a browser.
2. Type a task into the input field and click "Add".
3. Drag the task into a different column as needed.
4. Click the red ❌ icon to delete any task.
5. Your tasks will remain saved even after reloading the page.


Built with love and a lot of drag-and-drop events!

