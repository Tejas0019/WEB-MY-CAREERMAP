// Inject a floating To-Do button on every page that includes this script
(function () {
  try {
    const style = document.createElement('style');
    style.textContent = `
      .todo-fab {
        position: fixed;
        right: 20px;
        bottom: 20px;
        height: 56px;
        width: 56px;
        border-radius: 50%;
        background: #2563eb;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.25);
        cursor: pointer;
        z-index: 9999;
        border: none;
      }
      .todo-fab:hover { background: #1d4ed8; }
      .todo-fab-tooltip {
        position: fixed;
        right: 88px;
        bottom: 32px;
        background: rgba(0,0,0,0.75);
        color: #fff;
        padding: 6px 10px;
        border-radius: 6px;
        font-family: Poppins, system-ui, -apple-system, sans-serif;
        font-size: 12px;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('button');
    btn.className = 'todo-fab';
    btn.setAttribute('aria-label', 'Open To-Do List');
    btn.title = 'Open To-Do List';
    btn.innerText = '✓';
    btn.addEventListener('click', function () {
      const base = window.location.origin;
      // Support both /todolist.html and server route /todolist
      window.location.href = base + '/todolist';
    });

    // Optional small tooltip for non-title browsers
    const tip = document.createElement('div');
    tip.className = 'todo-fab-tooltip';
    tip.textContent = 'To-Do';

    document.body.appendChild(btn);
    document.body.appendChild(tip);
  } catch (e) {
    // Fail silently if DOM not available
  }
})();


