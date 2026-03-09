// fungsi buat ngambil data user
const getUsers = () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
};

// simpen data user ke localstorage
const saveUsers = (usersArray) => {
    localStorage.setItem('users', JSON.stringify(usersArray));
};

// fungsi buat ngurus error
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
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearErrors();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const retypePassword = document.getElementById('retypePassword').value;
            const terms = document.getElementById('terms').checked;

            let isValid = true;

            // ngecek kalo form kosong
            if (!name) {
                showError('name', 'nameError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!email) {
                showError('email', 'emailError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!password) {
                showError('password', 'passwordError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!retypePassword) {
                showError('retypePassword', 'retypePasswordError', 'This field can\'t be empty');
                isValid = false;
            }

            if (!terms) {
                // cari container terms buat nambah error
                const cbGroup = document.querySelector('.checkbox-group');
                cbGroup.classList.add('error');
                const termsError = document.getElementById('termsError');
                termsError.textContent = 'You must agree to the terms';
                termsError.style.display = 'block';
                isValid = false;
            }

            // cek aturan password
            // minimal 8 huruf, 1 huruf besar, 1 simbol
            const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
            if (password && !passwordRegex.test(password)) {
                showError('password', 'passwordError', 'Password does not meet criteria');
                isValid = false;
            }

            // cocokin password yg diketik ulang
            if (password && retypePassword && password !== retypePassword) {
                showError('retypePassword', 'retypePasswordError', 'Passwords do not match');
                isValid = false;
            }

            // cek apa emailnya udah pernah kedaftar
            const users = getUsers();
            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                showError('email', 'emailError', 'This email is already registered');
                isValid = false;
            }

            if (isValid) {
                // proses pendaftaran user
                users.push({
                    name,
                    email,
                    password
                });
                saveUsers(users);

                // ambil nama buat dilog aja
                const savedNames = users.map(u => u.name);
                console.log('Registered valid users:', savedNames);

                // pindahin ke halaman login
                window.location.href = '/index.html';
            }
        });
    }
});
