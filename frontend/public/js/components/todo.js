// frontend/public/js/components/todo.js
const TodoApp = {
    todos: [],
    container: null,

    init(selector) {
        this.container = document.querySelector(selector);
        this.loadTodos();
    },

    async loadTodos() {
        this.renderLoading();
        try {
            this.todos = await api.get('/api/todos');
            this.render();
        } catch (err) {
            this.renderError(err.message);
        }
    },

    async addTodo(content) {
        const newTodo = await api.post('/api/todos', { content });
        this.todos.unshift(newTodo); // Add to the top
        this.render();
        Toast.show('新增成功！', 'success');
    },

    async deleteTodo(id) {
        await api.delete(`/api/todos/${id}`);
        const todoElement = document.querySelector(`.todo-item[data-id="${id}"]`);
        if (todoElement) {
            todoElement.classList.add('removing');
            todoElement.addEventListener('transitionend', () => {
                this.todos = this.todos.filter(t => t.id !== id);
                this.render();
                Toast.show('已刪除', 'success');
            });
        }
    },

    render() {
        if (this.todos.length === 0) {
            this.renderEmpty();
            return;
        }
        const todoListHTML = this.todos.map(todo => this.getTodoHTML(todo)).join('');
        this.container.innerHTML = `<ul class="todo-list">${todoListHTML}</ul>`;

        // Stagger animation
        const items = this.container.querySelectorAll('.todo-item');
        items.forEach((item, index) => {
            setTimeout(() => item.classList.add('visible'), index * 100);
        });
    },

    getTodoHTML(todo) {
        return `
            <li class="todo-item glass-card" data-id="${todo.id}">
                <span class="status-dot"></span>
                <p class="todo-content">${this.escapeHtml(todo.content)}</p>
                <button class="delete-icon" onclick="handleDeleteClick(${todo.id}, '${this.escapeHtml(todo.content)}')">
                    &#128465;
                </button>
            </li>
        `;
    },

    renderLoading() {
        this.container.innerHTML = `
            <div class="loading-indicator">
                <div class="spinner"></div>
                <p>載入中...</p>
            </div>`;
    },

    renderEmpty() {
        this.container.innerHTML = `
            <div class="empty-state glass-card">
                <h3>目前沒有待辦</h3>
                <p>點擊右上角新增第一筆待辦吧！</p>
            </div>`;
    },

    renderError(message) {
        this.container.innerHTML = `
            <div class="error-state glass-card">
                <h3>載入失敗</h3>
                <p>${message}</p>
                <button class="neon-button" onclick="TodoApp.loadTodos()">重試</button>
            </div>`;
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};
