# To-Do App

A to-do app in plain HTML, CSS and JavaScript (no framework, no library). It loads 10 tasks from the API, and lets you add, complete and delete tasks. Changes live in memory only; a refresh reloads from the API.

**API used:** https://jsonplaceholder.typicode.com/todos?_limit=10

**What each file does**
- `js/api.js` - fetches the tasks from the API. Nothing else (no DOM code).
- `js/ui.js` - builds and updates the HTML, and catches events. Nothing else (no network code).
- `js/main.js` - the only file that connects the other two; holds the task data and the add/toggle/delete logic.

**How to run:** open the folder in VS Code and start it with Live Server (modules do not work on `file://`).
