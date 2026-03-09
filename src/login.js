// fungsi buat ngambil data user
const getUsers = () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
};

// fungsi buat nampilin handle error
const showError = (inputId, errorId, message) => {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.add('error');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
};

const clearErrors = () => {
    document.querySelectorAll('.error-text').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearErrors();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            let isValid = true;

            // ngecek kalo inputan kosong
            if (!email) {
                showError('email', 'emailError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!password) {
                showError('password', 'passwordError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!isValid) return;

            // ngecek user nya ada yg sesuai gak sama inputan
            const users = getUsers();
            const userMatch = users.find(user => user.email === email && user.password === password);

            if (userMatch) {
                // kalo sukses login
                alert(`Login Complete! Welcome ${userMatch.name}.`);
                loginForm.reset();
            } else {
                // ngecek ini karna email gak ada atau cuma salah password aja
                const emailMatches = users.filter(user => user.email === email);
                if (emailMatches.length === 0) {
                    showError('email', 'emailError', 'No account found with this email');
                } else {
                    showError('password', 'passwordError', 'Incorrect password');
                }
            }
        });
    }
});
