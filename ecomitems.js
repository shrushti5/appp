const getdetails = async () => {
    try {
        const response = await fetch("http://localhost:8000/ecom/ecommerceitems", {
            method: "GET",
            credentials: "include"
        });
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();
        const container = document.getElementById("projects-container");
        const projects = Array.isArray(data) ? data : data.ecommerce_items ? data.ecommerce_items : [data];
        container.innerHTML = ""; // Clear existing content
        projects.forEach((project) => {
            const box = document.createElement("div");
            box.classList.add("proj-box");
            box.innerHTML = `
                <h3>Item Name: ${project.item_name}</h3>
                <p><b>Heading:</b> ${project.heading}</p>
                <p><b>Description:</b> ${project.description}</p>
                <p><b>Date:</b> ${project.datee}</p>
                <p><b>Time:</b> ${project.timee}</p>
                <p><b>Quantity:</b> ${project.quantity}</p>
                <p><b>Price:</b> ${project.price}</p>
             
                <p><b>Email:</b> ${project.user_id}</p>
            `;
            container.appendChild(box);
        }
        );
    } catch (error) {
        console.error("Error fetching projects:", error);
        alert("An error occurred while fetching projects. Please try again.");
    }
};

document.addEventListener("DOMContentLoaded", getdetails);
