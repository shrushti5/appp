const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const heading = "transport service";
    const timee = form.querySelector('input[name="time"]').value;
    const strt_loc = form.querySelector('input[name="strt"]').value;
    const drop_loc = form.querySelector('input[name="drop"]').value;
    const typee = form.querySelector('input[name="type"]').value;
    const perso = form.querySelector('input[name="persons"]').value;
    const date = form.querySelector('input[name="datee"]').value;
    const pricee = form.querySelector('input[name="price"]').value;

    const payload = {
        heading: heading,
        time: timee,
        strt: strt_loc,
        drop: drop_loc,
        datee:date,
        type: typee,
        persons: perso,
        price:pricee
    };

    try {
        const response = await fetch('http://localhost:8000/lemma/cretser/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            credentials: "include"
        });

        const data = await response.json();

        // adjust this to match your backend response
        if (response.ok && data.message === "Service created successfully") {
            window.location.href = 'admin.html';
        } else {
            alert('Request failed: ' + (data.message || 'Something went wrong'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
});

