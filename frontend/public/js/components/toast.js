// frontend/public/js/components/toast.js
const Toast = {
    show(message, type = 'success', duration = 3000) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOut 0.5s forwards';
            toast.addEventListener('animationend', () => toast.remove());
        }, duration);

        const keyframes = `
            @keyframes slideOut {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100%); }
            }`;
        if (!document.getElementById('toast-keyframes')) {
            const styleSheet = document.createElement("style");
            styleSheet.id = 'toast-keyframes';
            styleSheet.innerText = keyframes;
            document.head.appendChild(styleSheet);
        }
    }
};
