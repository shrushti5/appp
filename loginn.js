document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const username = form.querySelector('input[name="username"]').value;
        const email = form.querySelector('input[name="email"]').value;
        console.log(username, email);

        const payload = {
            name: username,
            email: email
        };

        try {
            // API call
            const response = await fetch('http://localhost:8000/lemma/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
                credentials: "include"   // ensures cookies are sent/stored
            });

            const data = await response.json();

            // 
            if (response.ok && data.message === "Logged in successfully") {
    window.location.href = 'admin.html';
} else {
    alert('Login failed: ' + (data.message || 'Invalid credentials'));
}
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        }
    });
});
