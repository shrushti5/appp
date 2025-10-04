const form = document.querySelector('form');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = form.querySelector('input[name="username"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const payload = {
        name: username,
        email: email
    };
    try {
        const response = await fetch('http://localhost:8000/lemma/usergen', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            credentials: "include"
        });
        const data = await response.json();
        // adjust this to match your backend response
        if (response.ok && data.message === "User created successfully") {
            window.location.href = 'loginpage.html';

        } else {
            alert('Request failed: ' + (data.message || 'Something went wrong'));
        }       
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
});
