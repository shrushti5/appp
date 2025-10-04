const getdetails = async () => {
    try {
        const response = await fetch('http://localhost:8000/lemma/getservicee', {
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
        
        const services = Array.isArray(data) ? data : data.services ? data.services : [data];

        services.forEach(service => {
            const box = document.createElement("div");
            box.classList.add("proj-card");

            box.innerHTML = `
                <div class="card-header">
                    ${service.heading || service.name || 'Untitled Project'}
                </div>
                <div class="card-body">
                    <div class="info-item"><span class="info-label">Description:</span> ${service.description || 'N/A'}</div>
                    <div class="info-item"><span class="info-label">Start:</span> ${service.strt || 'N/A'}</div>
                    <div class="info-item"><span class="info-label">Drop:</span> ${service.drop || 'N/A'}</div>
                    <div class="info-item"><span class="info-label">Time:</span> ${service.time || 'N/A'}</div>
                    <div class="info-item"><span class="info-label">Type:</span> ${service.type || 'N/A'}</div>
                    <div class="info-item"><span class="info-label">Persons:</span> ${service.persons || 'N/A'}</div>
                    <button class="btn comment-btn" data-user-id="${service.user_id}">
                        <i class="fas fa-comment me-1"></i>Comment
                    </button>
                    <div class="comment-section" style="display: none;">
                        <textarea class="comment-textarea mb-3" placeholder="Share your thoughts on this project..." rows="3"></textarea>
                        <button class="btn submit-comment"><i class="fas fa-paper-plane me-1"></i>Submit</button>
                    </div>
                </div>
            `;

            container.appendChild(box);
            const commentBtn = box.querySelector(".comment-btn");
            const commentSection = box.querySelector(".comment-section");
            const submitBtn = box.querySelector(".submit-comment");

            commentBtn.addEventListener("click", () => {
                const isVisible = commentSection.style.display === "block";
                commentSection.style.display = isVisible ? "none" : "block";
                commentSection.classList.toggle("show", !isVisible);
            });
            
            submitBtn.addEventListener("click", async (e) => {
                const textarea = commentSection.querySelector("textarea");
                const comment = textarea.value.trim();

                if (!comment) {
                    alert("Comment cannot be empty!");
                    return;
                }

                try {
                    const projId = commentBtn.getAttribute("data-user-id");

                    const res = await fetch("http://localhost:8000/lemma/addcoment", {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            user_id: projId,
                            heading: "transport service",
                            comment: comment
                        })
                    });

                    if (!res.ok) throw new Error(`Error: ${res.status}`);

                    const result = await res.json();
                    console.log("Comment submitted:", result);
                    alert("Comment added successfully!");

                    textarea.value = "";
                    commentSection.style.display = "none";
                    commentSection.classList.remove("show");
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