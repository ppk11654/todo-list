// frontend/public/js/components/modal.js
class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
        this.closeButtons = this.modal.querySelectorAll('.close-modal-btn, .cancel-btn');
        this.init();
    }
    init() {
        this.closeButtons.forEach(btn => btn.addEventListener('click', () => this.hide()));
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.hide();
        });
    }
    show() { this.modal.classList.remove('hidden'); }
    hide() { this.modal.classList.add('hidden'); }
}
