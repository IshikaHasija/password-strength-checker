const passwordInput = document.getElementById('password');
        const strengthFill = document.getElementById('strength-fill');
        const strengthText = document.getElementById('strength-text');
        const toggleBtn = document.getElementById('togglrBtn');

        toggleBtn.addEventListener('click', () => {
            if(passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleBtn.innerHTML = '🙈';
            } else {
                passwordInput.type = 'password';
                toggleBtn.innerHTML = '👁';
            }
        });

        passwordInput.addEventListener('input', () => {
            const password = passwordInput.value;
            const strength = calculateStrength(password);
            updateUI(strength);
        });

        function calculateStrength(password) {
            let score = 0;
            if (!password) return 0;

            if (password.length >= 8) score++;
            if (password.length >= 12) score++;
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
            if (/\d/.test(password)) score++;
            if (/[^A-Za-z0-9]/.test(password)) score++;

            return Math.max(1, score);
        }

        function updateUI(score) {
            const colors = ['#e0e0e0', '#ff4d4d', '#ffa500', '#cccc00', '#4caf50', '#008000'];
            const widths = ['0%', '20%', '40%', '60%', '80%', '100%'];
            const texts = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];

            strengthFill.style.width = widths[score];
            strengthFill.style.backgroundColor = colors[score];
            strengthText.textContent = texts[score];
            strengthText.style.color = colors[score];
        }