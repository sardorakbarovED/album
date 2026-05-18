const button = document.getElementById("load-button");
const status = document.getElementById("status");
const gallery = document.getElementById("gallery");

function loadAlbums() {
    status.textContent = "Galereya yuklanmoqda...";
    gallery.innerHTML = "";
    button.disabled = true;

    fetch("https://jsonplaceholder.typicode.com/albums?_limit=10")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Server javobi xato: " + response.status);
            }
            return response.json();
        })
        .then(function(albums) {
            if (!Array.isArray(albums) || albums.length === 0) {
                status.textContent = "Hech qanday albom topilmadi.";
                return;
            }

            status.textContent = "";
            gallery.append.apply(gallery, albums.map(createAlbumCard));
        })
        .catch(function(error) {
            status.textContent = "Yuklashda xato yuz berdi. Iltimos, qaytadan urinib ko'ring.";
            console.error(error);
        })
        .finally(function() {
            button.disabled = false;
        });
}

function createAlbumCard(album) {
    const card = document.createElement("article");
    card.className = "album-card";
    card.innerHTML = `
        <h2>${escapeHtml(album.title)}</h2>
        <p><strong>Album ID:</strong> ${album.id}</p>
        <p><strong>User ID:</strong> ${album.userId}</p>
    `;
    return card;
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

button.addEventListener("click", loadAlbums);
