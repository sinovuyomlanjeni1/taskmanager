let editingTaskId = null;

document.addEventListener('DOMContentLoaded', () => {
    fetchAll();

    document.getElementById('taskForm').addEventListener('submit', handleSubmit);
});

/* ---------------- FORM SUBMIT ---------------- */

function handleSubmit(e) {
    e.preventDefault();

    const task = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        dueDate: document.getElementById('dueDate').value,
        priority: document.getElementById('priority').value,
        completed: false
    };

    // ADD
    if (editingTaskId === null) {
        fetch('/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        })
        .then(() => resetForm());
    }
    // UPDATE
    else {
        fetch(`/tasks/${editingTaskId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        })
        .then(() => resetForm());
    }
}

/* ---------------- FETCH ALL SECTIONS ---------------- */

function fetchAll() {
    fetchTasks();
    fetchOverdue();
    fetchDueSoon();
    fetchCompleted();
}

function fetchTasks() {
    fetch('/tasks')
        .then(res => res.json())
        .then(tasks => render(tasks, 'taskList', true));
}

function fetchOverdue() {
    fetch('/tasks/overdue')
        .then(res => res.json())
        .then(tasks => render(tasks, 'overdueTasks', false));
}

function fetchDueSoon() {
    fetch('/tasks/due-soon')
        .then(res => res.json())
        .then(tasks => render(tasks, 'dueSoonTasks', false));
}

function fetchCompleted() {
    fetch('/tasks/completed')
        .then(res => res.json())
        .then(tasks => render(tasks, 'completedTasks', false));
}

/* ---------------- RENDER ---------------- */

function render(tasks, elementId, allowEdit) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';

    if (!tasks || tasks.length === 0) {
        container.innerHTML = '<p>No tasks</p>';
        return;
    }

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task-item';

        div.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''}
                onchange="toggleCompleted(${task.id}, this.checked)" />

            <strong>${task.title}</strong>
            <p>${task.description}</p>
            <p>Due: ${task.dueDate}</p>
            <p>Priority: ${task.priority}</p>

            ${allowEdit ? `
                <button onclick="editTask(
                    ${task.id},
                    '${task.title}',
                    '${task.description}',
                    '${task.dueDate}',
                    '${task.priority}'
                )">Edit</button>
            ` : ''}

            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        container.appendChild(div);
    });
}

/* ---------------- ACTIONS ---------------- */

function editTask(id, title, description, dueDate, priority) {
    editingTaskId = id;

    document.getElementById('title').value = title;
    document.getElementById('description').value = description;
    document.getElementById('dueDate').value = dueDate;
    document.getElementById('priority').value = priority;

    document.querySelector('#taskForm button').textContent = 'Update Task';
}

function toggleCompleted(id, completed) {
    fetch(`/tasks/${id}/completed?completed=${completed}`, {
        method: 'PATCH'
    }).then(() => fetchAll());
}

function deleteTask(id) {
    fetch(`/tasks/${id}`, { method: 'DELETE' })
        .then(() => fetchAll());
}

/* ---------------- RESET ---------------- */

function resetForm() {
    editingTaskId = null;
    document.getElementById('taskForm').reset();
    document.querySelector('#taskForm button').textContent = 'Add Task';
    fetchAll();
}
