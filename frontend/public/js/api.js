// frontend/public/js/api.js
const API_BASE = 'http://localhost:8000';

const api = {
    async request(endpoint, options = {}) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                headers: { 'Content-Type': 'application/json', ...options.headers },
                ...options
            });
            if (!res.ok) {
                const error = await res.json().catch(() => ({ detail: `HTTP 錯誤: ${res.status}` }));
                throw new Error(error.detail || `未知的 API 錯誤`);
            }
            if (res.status === 204 || res.headers.get('content-length') === '0') {
                return null; // 處理 204 No Content 或空回應
            }
            return res.json();
        } catch (err) {
            console.error(`API 請求失敗 [${options.method || 'GET'} ${endpoint}]:`, err);
            throw err;
        }
    },
    get(endpoint) { return this.request(endpoint); },
    post(endpoint, data) { return this.request(endpoint, { method: 'POST', body: JSON.stringify(data) }); },
    put(endpoint, data) { return this.request(endpoint, { method: 'PUT', body: JSON.stringify(data) }); },
    delete(endpoint) { return this.request(endpoint, { method: 'DELETE' }); }
};
