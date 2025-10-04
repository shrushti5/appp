const form = document.querySelector('form');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const heading =document.getElementById("service_id").value;;
    const timee = form.querySelector('input[name="time"]').value;
    const description = form.querySelector('input[name="strt"]').value;
    const proj_name = form.querySelector('input[name="drop"]').value;
    const date = form.querySelector('input[name="datee"]').value;
    const payload = {
        proj_name: proj_name,
        heading: heading,
        description: description,
        datee:date,
        time: timee
    };
    try {
        const response = await fetch('http://localhost:8000/proj/createproj/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            credentials: "include"
        });
        const data = await response.json();

        // adjust this to match your backend response
        if (response.ok && data.message === "POJ created successfully") {
            window.location.href = 'admin.html';
        } else {
            alert('Request failed: ' + (data.message || 'Something went wrong'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
});






