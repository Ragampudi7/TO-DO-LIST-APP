document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskDate = document.getElementById('task-date');
    const taskList = document.getElementById('task-list');
    const filterButtons = document.querySelectorAll('.filters button');

    // Load tasks from local storage on page load
    loadTasks();
    setActiveFilter('filter-all');

    // Event listener for adding a new task
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        const taskDueDate = taskDate.value;

        if (taskText !== '') {
            addTask(taskText, taskDueDate);
            taskInput.value = '';
            taskDate.value = '';
            saveTasks();
            filterTasks();
        }
    });

    // Event listener for task list actions (complete and delete)
    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const li = target.closest('li');

        if (!li) return;

        if (target.classList.contains('delete-btn')) {
            li.remove();
            saveTasks();
            filterTasks();
        } else if (target.classList.contains('task-text') || target.tagName === 'LI') {
            li.classList.toggle('completed');
            saveTasks();
            filterTasks();
        }
    });

    // Event listeners for filtering tasks
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            setActiveFilter(button.id);
            filterTasks();
        });
    });

    function addTask(text, date, isCompleted = false) {
        const li = document.createElement('li');
        li.classList.toggle('completed', isCompleted);

        const taskInfo = document.createElement('div');
        taskInfo.classList.add('task-info');

        const taskText = document.createElement('span');
        taskText.classList.add('task-text');
        taskText.textContent = text;
        taskInfo.appendChild(taskText);

        if (date) {
            const dueDate = document.createElement('span');
            dueDate.textContent = ` (Due: ${date})`;
            dueDate.classList.add('due-date');
            taskInfo.appendChild(dueDate);
        }

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-btn');

        li.appendChild(taskInfo);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    }

    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#task-list li').forEach(task => {
            const taskText = task.querySelector('.task-text').textContent;
            const dueDateElement = task.querySelector('.due-date');
            const dueDate = dueDateElement ? dueDateElement.textContent.replace(' (Due: ', '').replace(')', '') : '';
            const completed = task.classList.contains('completed');
            tasks.push({ text: taskText, date: dueDate, completed: completed });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            addTask(task.text, task.date, task.completed);
        });
    }

    function filterTasks() {
        const activeFilter = document.querySelector('.filters button.active').id;
        const tasks = document.querySelectorAll('#task-list li');

        tasks.forEach(task => {
            const isCompleted = task.classList.contains('completed');
            switch (activeFilter) {
                case 'filter-pending':
                    task.style.display = isCompleted ? 'none' : 'flex';
                    break;
                case 'filter-completed':
                    task.style.display = isCompleted ? 'flex' : 'none';
                    break;
                case 'filter-all':
                default:
                    task.style.display = 'flex';
                    break;
            }
        });
    }

    function setActiveFilter(id) {
        filterButtons.forEach(button => {
            button.classList.remove('active');
        });
        document.getElementById(id).classList.add('active');
    }
});