// frontend/public/js/main.js
let deleteTodoId = null;

document.addEventListener('DOMContentLoaded', () => {
    TodoApp.init('#main-content');

    const addModal = new Modal('add-modal');
    const deleteModal = new Modal('delete-modal');

    // --- Add Todo Logic ---
    document.getElementById('add-todo-btn').addEventListener('click', () => {
        addModal.show();
        document.getElementById('todo-content-input').focus();
    });

    const addForm = document.getElementById('add-todo-form');
    const contentInput = document.getElementById('todo-content-input');
    const errorMsg = addForm.querySelector('.error-message');
    const submitBtn = addForm.querySelector('.submit-btn');

    addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const content = contentInput.value.trim();

        if (content.length < 1 || content.length > 100) {
            contentInput.classList.add('invalid');
            errorMsg.textContent = '內容長度需介於 1-100 字';
            return;
        }

        toggleButtonLoading(submitBtn, true);
        try {
            await TodoApp.addTodo(content);
            addForm.reset();
            addModal.hide();
        } catch (err) {
            Toast.show(`新增失敗: ${err.message}`, 'error');
        } finally {
            toggleButtonLoading(submitBtn, false);
        }
    });

    contentInput.addEventListener('input', () => {
        if (contentInput.classList.contains('invalid')) {
            contentInput.classList.remove('invalid');
            errorMsg.textContent = '';
        }
    });

    // --- Delete Todo Logic ---
    window.handleDeleteClick = (id, content) => {
        deleteTodoId = id;
        const confirmText = document.getElementById('delete-confirm-text');
        confirmText.textContent = `您確定要刪除「${content.length > 20 ? content.substring(0, 20) + '...' : content}」嗎？`;
        deleteModal.show();
    };

    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    confirmDeleteBtn.addEventListener('click', async () => {
        if (!deleteTodoId) return;

        toggleButtonLoading(confirmDeleteBtn, true);
        try {
            await TodoApp.deleteTodo(deleteTodoId);
            deleteModal.hide();
        } catch (err) {
            Toast.show(`刪除失敗: ${err.message}`, 'error');
        } finally {
            toggleButtonLoading(confirmDeleteBtn, false);
            deleteTodoId = null;
        }
    });
});

function toggleButtonLoading(button, isLoading) {
    const text = button.querySelector('.btn-text');
    const spinner = button.querySelector('.spinner');
    if (isLoading) {
        button.disabled = true;
        text.classList.add('hidden');
        spinner.classList.remove('hidden');
    } else {
        button.disabled = false;
        text.classList.remove('hidden');
        spinner.classList.add('hidden');
    }
}
