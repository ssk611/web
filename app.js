(() => {
  const views = Array.from(document.querySelectorAll("[data-view]"));
  const navLinks = Array.from(document.querySelectorAll("[data-page]"));

  function showPage() {
    const requested = window.location.hash.slice(1) || "overview";
    const activeView = views.find((view) => view.dataset.view === requested) || views[0];
    const page = activeView.dataset.view;

    views.forEach((view) => {
      const active = view === activeView;
      view.hidden = !active;
      view.classList.toggle("is-active", active);
    });

    navLinks.forEach((link) => {
      if (link.dataset.page === page) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.title = page === "overview"
      ? "Web Technologies | Evaluations"
      : `${activeView.querySelector("h1").textContent} | Web Technologies`;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.addEventListener("hashchange", showPage);
  showPage();

  const root = document.getElementById("react-root");
  const error = document.getElementById("react-error");

  if (!window.React || !window.ReactDOM || !root) {
    if (error) error.hidden = false;
    if (root) root.hidden = true;
    return;
  }

  const h = window.React.createElement;
  const useState = window.React.useState;

  function TodoApp() {
    const [page, setPage] = useState("home");
    const [draft, setDraft] = useState("");
    const [tasks, setTasks] = useState([]);
    const completedCount = tasks.filter((task) => task.completed).length;
    const progress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

    function addTask(event) {
      event.preventDefault();
      const name = draft.trim();
      if (!name) return;

      setTasks((current) => [
        ...current,
        { id: `${Date.now()}-${Math.random()}`, name, completed: false }
      ]);
      setDraft("");
    }

    function toggleTask(id) {
      setTasks((current) => current.map((task) => (
        task.id === id ? { ...task, completed: !task.completed } : task
      )));
    }

    return h("div", { className: "todo-app" },
      h("div", { className: "todo-app-header" },
        h("h3", null, "To-Do List"),
        h("div", { className: "todo-tabs", role: "tablist", "aria-label": "To-Do List pages" },
          h("button", {
            className: "todo-tab",
            type: "button",
            role: "tab",
            "aria-selected": page === "home",
            onClick: () => setPage("home")
          }, "Home"),
          h("button", {
            className: "todo-tab",
            type: "button",
            role: "tab",
            "aria-selected": page === "tasks",
            onClick: () => setPage("tasks")
          }, "Task Management")
        )
      ),
      page === "home"
        ? h("section", { className: "todo-panel todo-home", role: "tabpanel" },
            h("p", { className: "eyebrow" }, "YOUR DAILY OVERVIEW"),
            h("h4", null, "A little progress adds up."),
            h("p", { className: "todo-copy" }, "Welcome to your task list. Add an activity, then check it off when it is done."),
            h("div", { className: "todo-stats" },
              h("div", { className: "todo-stat" },
                h("span", null, "Total tasks"),
                h("strong", null, String(tasks.length))
              ),
              h("div", { className: "todo-stat" },
                h("span", null, "Completed"),
                h("strong", null, String(completedCount))
              )
            ),
            h("div", {
              className: "todo-progress",
              role: "progressbar",
              "aria-label": "Task completion",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": progress
            }, h("span", { style: { width: `${progress}%` } })),
            h("button", {
              className: "button button-primary",
              type: "button",
              onClick: () => setPage("tasks")
            }, "Manage tasks", h("span", { "aria-hidden": "true" }, "→"))
          )
        : h("section", { className: "todo-panel", role: "tabpanel" },
            h("p", { className: "eyebrow" }, "TASK MANAGEMENT"),
            h("h4", null, "What would you like to do?"),
            h("form", { className: "task-form", onSubmit: addTask },
              h("input", {
                type: "text",
                value: draft,
                placeholder: "Enter a task",
                "aria-label": "Enter a task",
                onChange: (event) => setDraft(event.target.value),
                required: true
              }),
              h("button", { className: "button button-primary", type: "submit" }, "Add task")
            ),
            h("h5", null, `All tasks (${tasks.length})`),
            h("div", { className: "task-list", "aria-live": "polite" },
              tasks.length === 0
                ? h("p", { className: "empty-state" }, "No tasks yet. Add one above to get started.")
                : tasks.map((task) => h("label", { className: "task-row", key: task.id },
                    h("input", {
                      type: "checkbox",
                      checked: task.completed,
                      onChange: () => toggleTask(task.id),
                      "aria-label": `Mark ${task.name} ${task.completed ? "incomplete" : "complete"}`
                    }),
                    h("span", { className: task.completed ? "is-complete" : "" }, task.name)
                  ))
            )
          )
    );
  }

  try {
    window.ReactDOM.createRoot(root).render(h(TodoApp));
  } catch (renderError) {
    root.hidden = true;
    error.hidden = false;
    console.error("Could not render the React evaluation demo.", renderError);
  }
})();
