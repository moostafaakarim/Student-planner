const e = React.createElement;

function TaskColumn(props) {
  return e("div", { className: "column" },
    e("h2", null, props.title + " (" + props.tasks.length + ")")
  );
}

function AddTaskForm(props) {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "") {
      return;
    }
    props.onAdd(title.trim(), description.trim());
    setTitle("");
    setDescription("");
  }

  return e("form", { className: "add-form", onSubmit: handleSubmit },
    e("label", { htmlFor: "task-title" }, "Task title"),
    e("input", {
      id: "task-title",
      type: "text",
      value: title,
      placeholder: "e.g. Study for ITEC exam",
      onChange: function (event) { setTitle(event.target.value); }
    }),
    e("label", { htmlFor: "task-desc" }, "Description (optional)"),
    e("input", {
      id: "task-desc",
      type: "text",
      value: description,
      placeholder: "e.g. Review chapters 5 and 6",
      onChange: function (event) { setDescription(event.target.value); }
    }),
    e("button", { type: "submit" }, "Add")
  );
}

function App() {
  const [tasks, setTasks] = React.useState([
    { id: 1, title: "Study for ITEC 3020 exam", description: "Review Topic 5", status: "todo" },
    { id: 2, title: "Finish lab report", description: "", status: "progress" }
  ]);

  function addTask(title, description) {
    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      status: "todo"
    };
    setTasks(tasks.concat(newTask));
  }

  const todoTasks = tasks.filter(function (task) { return task.status === "todo"; });
  const progressTasks = tasks.filter(function (task) { return task.status === "progress"; });
  const doneTasks = tasks.filter(function (task) { return task.status === "done"; });

  return e("div", { className: "app" },
    e("h1", null, "Study Planner"),
    e("p", null, "Total tasks: " + tasks.length),
    e(AddTaskForm, { onAdd: addTask }),
    e("div", { className: "board" },
      e(TaskColumn, { title: "To Do", tasks: todoTasks }),
      e(TaskColumn, { title: "In Progress", tasks: progressTasks }),
      e(TaskColumn, { title: "Done", tasks: doneTasks })
    )
  );
}

ReactDOM.render(e(App), document.getElementById("display"));