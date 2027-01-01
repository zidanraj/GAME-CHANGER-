// Load Data
let routines = JSON.parse(localStorage.getItem('routines')) || [];
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// --- ROUTINE LOGIC ---
function renderRoutines() {
    const container = document.getElementById('routineContainer');
    if (!container) return;
    container.innerHTML = '';
    routines.forEach((r, i) => {
        container.innerHTML += `
            <div class="item-box">
                <div>
                    <h3 style="color:var(--accent)">${r.name}</h3>
                    <p style="white-space: pre-wrap; opacity: 0.8;">${r.steps}</p>
                </div>
                <div class="actions">
                    <button onclick="editRoutine(${i})" style="background:none; border:none; color:white; cursor:pointer; margin-right:10px;"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteRoutine(${i})" style="background:none; border:none; color:var(--primary); cursor:pointer;"><i class="fas fa-trash"></i></button>
                </div>
            </div>`;
    });
    localStorage.setItem('routines', JSON.stringify(routines));
}

function addRoutine() {
    const name = document.getElementById('routineName').value;
    const steps = document.getElementById('routineSteps').value;
    if (name && steps) {
        routines.push({ name, steps });
        document.getElementById('routineName').value = '';
        document.getElementById('routineSteps').value = '';
        renderRoutines();
    }
}

function deleteRoutine(i) {
    routines.splice(i, 1);
    renderRoutines();
}

function editRoutine(i) {
    const r = routines[i];
    document.getElementById('routineName').value = r.name;
    document.getElementById('routineSteps').value = r.steps;
    deleteRoutine(i);
}

// --- TO-DO LOGIC ---
function renderTodos() {
    const container = document.getElementById('todoContainer');
    if (!container) return;
    container.innerHTML = '';
    todos.sort((a,b) => new Date(a.date) - new Date(b.date));
    
    todos.forEach((t, i) => {
        container.innerHTML += `
            <div class="item-box" style="border-left-color: ${t.done ? '#00ff88' : var(--secondary)}">
                <div style="${t.done ? 'text-decoration: line-through; opacity: 0.5' : ''}">
                    <small>${t.date}</small>
                    <h4>${t.task}</h4>
                </div>
                <div>
                    <button onclick="toggleTodo(${i})" style="color:#00ff88; background:none; border:none; cursor:pointer; font-size:1.2rem;"><i class="fas ${t.done ? 'fa-check-circle' : 'fa-circle'}"></i></button>
                    <button onclick="deleteTodo(${i})" style="color:var(--primary); background:none; border:none; cursor:pointer; margin-left:10px;"><i class="fas fa-trash"></i></button>
                </div>
            </div>`;
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const date = document.getElementById('todoDate').value;
    const task = document.getElementById('todoTask').value;
    if (date && task) {
        todos.push({ date, task, done: false });
        document.getElementById('todoTask').value = '';
        renderTodos();
    }
}

function toggleTodo(i) {
    todos[i].done = !todos[i].done;
    renderTodos();
}

function deleteTodo(i) {
    todos.splice(i, 1);
    renderTodos();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if(document.getElementById('todoDate')) document.getElementById('todoDate').valueAsDate = new Date();
    renderRoutines();
    renderTodos();
});
