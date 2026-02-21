const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        console.error("Error fetching user data:", error);
        document.getElementById("user-container").innerHTML =
            "<p style='color: red;'>Failed to load user data.</p>";
    }
}

function displayUsers(users) {
    const container = document.getElementById("user-container");
    container.innerHTML = "";

    users.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;

        container.appendChild(userCard);
    });
}

fetchUsers();