const getdetails = async () => {
    try {
        const response = await fetch('http://localhost:8000/ecom/ecommerceitems', {
            method: 'GET',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        console.log("API response:", data);
        const container = document.getElementById("proj-container");

        const projects = Array.isArray(data) ? data : data.ecommerce_items ? data.ecommerce_items : [data];

        projects.forEach(project => {
            const box = document.createElement("div");
            box.classList.add("proj-card");

            box.innerHTML = `
           
                        
               <div class="card-body">
                            <div class="info-item"><span class="info-label">Heading:</span> ${project.item_name}</div>
                            <div class="info-item"><span class="info-label">Description:</span> ${project.description}</div>
                            <div class="info-item"><span class="info-label">Date:</span> ${project.datee}</div>
                            <div class="info-item"><span class="info-label">Time:</span> ${project.time}</div>
                            <div class="info-item"><span class="info-label">Username:</span> ${project.price}</div>
                            <div class="info-item"><span class="info-label">Email:</span> ${project.user_id}</div>
                            <button class="btn comment-btn"  data-user-id="${project.user_id}">
                                <i class="fas fa-comment me-1"></i>Comment
                            </button>
                            <div class="comment-section" style="display: none;">
                                <textarea class="comment-textarea mb-3" placeholder="Share your thoughts on this project..." rows="3"></textarea>
                                <button class="btn submit-comment"><i class="fas fa-paper-plane me-1"></i>Submit</button>
                            </div>
                        </div>
            `;

            container.appendChild(box);

            // Handle Comment button click
            const commentBtn = box.querySelector(".comment-btn");
            const commentSection = box.querySelector(".comment-section");
            const submitBtn = box.querySelector(".submit-comment"); // ✅ You forgot this

            commentBtn.addEventListener("click", () => {
                const isVisible = commentSection.style.display === "block";
                        commentSection.style.display = isVisible ? "none" : "block";
                        commentSection.classList.toggle("show", !isVisible);
            });

            // Handle Submit button click
            submitBtn.addEventListener("click", async (e) => {
                const textarea = commentSection.querySelector("textarea");
                const comment = textarea.value.trim();

                if (!comment) {
                    alert("Comment cannot be empty!");
                    return;
                }

                try {
                    const projId = commentBtn.getAttribute("data-user-id");

                    const res = await fetch("http://localhost:8000/ecom/addcartt", {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            item_id: projId,
                            // user_id: project.user_id,
                            heading: project.heading,
                            comment: comment
                        })
                    });

                    if (!res.ok) throw new Error(`Error: ${res.status}`);

                    const result = await res.json();
                    console.log("Comment submitted:", result);
                    alert("Comment added successfully!");

                    textarea.value = "";  // Clear textarea
                    commentSection.style.display = "none";  // Hide section again
                            commentSection.classList.remove("show");  // Hide box again
                } catch (err) {
                    console.error("Error submitting comment:", err);
                    alert("Failed to add comment.");
                }
            });
        });

    } catch (error) {
        console.error("Error fetching projects:", error);
    }
};

document.addEventListener('DOMContentLoaded', getdetails);