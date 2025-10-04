const form  = document.querySelector('form');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const heading ="ecommerce";
    const timee = form.querySelector('input[name="time"]').value;
    const description = form.querySelector('input[name="strt"]').value;
    const quantity = form.querySelector('input[name="drop"]').value;
    const date = form.querySelector('input[name="datee"]').value;
    const price = form.querySelector('input[name="price"]').value;
    const item_name= form.querySelector('input[name="service_id"]').value;
    const payload = {
        item_name: item_name,
        heading: heading,
        description: description,
        datee:date,
        timee: timee,
        quantity:quantity,
        price:price
    };
    try {
        const response = await fetch('http://localhost:8000/ecom/createecommerce', {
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
        }
            else {  
            alert('Request failed: ' + (data.message || 'Something went wrong'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
});
