
const form = document.getElementById("profileForm");
const message = document.getElementById("message");
const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image_url = document.getElementById("imageUrl").value.trim();

    message.textContent = "";
    profileCard.replaceChildren();

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        const profile = data.profile;

        const card = document.createElement("div");
        card.className = "profile-card";

        const image = document.createElement("img");
        image.src = profile.image_url;
        image.alt = "Profile picture";

        const heading = document.createElement("h2");
        heading.textContent = profile.name;

        const biography = document.createElement("p");
        biography.textContent = profile.bio;

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(biography);

        profileCard.appendChild(card);

        message.textContent = data.message;
        message.style.color = "green";

    } catch (error) {
        message.textContent = error.message || "Something went wrong";
        message.style.color = "red";
    }
});
