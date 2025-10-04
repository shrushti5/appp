const getdetails = async () => {
    try {
        const response = await fetch('http://localhost:8000/lemma/getcomments', {
            method: 'GET',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' }
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        console.log("Fetch response:", response.cmmonents);
        const data = await response.json();
        console.log("API response:", data);
        const container = document.getElementById("messages-container");
        container.innerHTML = ''; // Clear previous content
        const msgs = Array.isArray(data) ? data : data.cmmonents ? data.cmmonents : [data];
        if (msgs.length === 0) {
            const box = document.createElement("div");
            box.classList.add("msg-box");
            box.innerHTML = "<p>No messages</p>";
            container.appendChild(box);
        } else {
            msgs.forEach(msg => {
                const box = document.createElement("div");
                box.classList.add("msg-box");
                box.innerHTML = `
                    <h3>Message ID: ${msg.user_id}</h3>
                    <p><b>From:</b> ${msg.follows_id}</p>
                    <p><b>To:</b> ${msg.comment}</p>
                `;
                container.appendChild(box);
            });
        }
    } catch (error) {
        console.error("Error fetching messages:", error);
    }
};

getdetails();