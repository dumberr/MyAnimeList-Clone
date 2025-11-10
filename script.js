const animeData = [
    { 
        id: 1, 
        title: "Naruto", 
        image: "https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_.jpg", 
        rating: "8.2", 
        tags: "Action, Adventure, Fantasy"
    },
    { 
        id: 2, 
        title: "Attack on Titan", 
        image: "https://static.wikia.nocookie.net/shingekinokyojin/images/d/d8/Attack_on_Titan_Season_1.jpg/revision/latest?cb=20211005182832", 
        rating: "9.1", 
        tags: "Drama, Fantasy, Action"
    },
    { 
        id: 3, 
        title: "One Piece", 
        image: "https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
        rating: "8.7", 
        tags: "Adventure, Comedy, Fantasy"
    },
    {
        id: 5,
        title: "Neon Genesis Evangelion",
        image: "https://m.media-amazon.com/images/M/MV5BZjZjZGI3ZDQtODNmZC00NjE0LTlmYTUtOTljMWI2YjNmMTQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.5",
        tags: "Action, Drama, Sci-fi, Psychological"
    },
    {
        id: 4,
        title: "Demon Slayer",
        image: "https://m.media-amazon.com/images/M/MV5BNmQ5Zjg2ZTYtMGZmNC00M2Y3LTgwZGQtYmQ3NWI5MDdhZWNjXkEyXkFqcGc@._V1_.jpg",
        rating: "8.4",
        tags: "Action, Supernatural"
    },
    {
        id: 6,
        title: "Jujutsu Kaisen",
        image: "https://m.media-amazon.com/images/M/MV5BNmI1MmYxNWQtY2E5NC00ZTlmLWIzZGEtNzM1YmE3NDA5NzhjXkEyXkFqcGc@._V1_.jpg",
        rating: "8.5",
        tags: "Action, Supernatural"
    },
    {
        id: 7,
        title: "Oshi no Ko",
        image: "https://m.media-amazon.com/images/M/MV5BYzM3ZGJkN2YtOTQ5Ny00MzEyLTlkMzQtZDVhYzM3YWFlM2QwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.6",
        tags: "Drama, Crime"
    },
    {
        id: 8,
        title: "Black Lagoon",
        image: "https://m.media-amazon.com/images/M/MV5BMTI3NDMyM2QtMDc0NC00NTJhLThiMTYtYTYyMjkxM2JmMWM3XkEyXkFqcGc@._V1_.jpg",
        rating: "8.0",
        tags: "Action, Drama, Crime"
    },
    {
        id: 9,
        title: "To your Eternity",
        image: "https://m.media-amazon.com/images/M/MV5BMzZhYzAzODUtMzYxMi00OWE1LWI4ZTQtYzU4ZjgxZjcxODA3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.3",
        tags: "Adventure, Drama, Supernatural"
    },
    {
        id: 10,
        title: "Made in Abyss",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrItSOp2jUQNZohuxe95eEUFsBgs5y7CtUrA&s",
        rating: "8.6",
        tags: "Adventure, Drama, Fantasy"
    },
    {
        id: 11,
        title: "Mushoku Tensei",
        image: "https://m.media-amazon.com/images/M/MV5BYWQwNjk3MDItNDAxMS00YTQ2LWEyNDctMGYyZTE5OGQxNGQ1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.3",
        tags: "Adventure, Drama, Fantasy"
    },
    {
        id: 12,
        title: "Dororo",
        image: "https://m.media-amazon.com/images/M/MV5BYzk2ODAyZjctNjExNS00ZDk0LWE1ZDMtZmIyNzI2NjNjNjllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.3",
        tags: "Action, Drama, Fantasy"
    },
    {
        id: 13,
        title: "KonoSuba",
        image: "https://m.media-amazon.com/images/M/MV5BNTQ5NzJjMjgtNDliNC00YTdmLWJiOTQtYWRiMzY4OWU5NGQ3XkEyXkFqcGc@._V1_.jpg",
        rating: "8.1",
        tags: "Adventure, Comedy, Fantasy"
    },
    {
        id: 14,
        title: "Ancient Magus Bride",
        image: "https://m.media-amazon.com/images/M/MV5BODU3M2Y1NzktYTM2OS00ZDU0LTg4OWUtYTgyNzJkMDdmZGZiXkEyXkFqcGc@._V1_.jpg",
        rating: "8.0",
        tags: "Drama, Fantasy, Romance"
    },
    {
        id: 15,
        title: "Your Lie in April",
        image: "https://m.media-amazon.com/images/M/MV5BZGMyYmFmNzgtMWQ4NS00MWE2LTg4YmEtZGY1MTBiODE0YmE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.6",
        tags: "Drama, Music, Romance"
    },
    {
        id: 16,
        title: "86",
        image: "https://m.media-amazon.com/images/M/MV5BOWNmY2IzOGItMmQyNy00ZTM0LThiNjItODM3YzdkYjRlNWU1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.3",
        tags: "Action, Drama, Sci-fi"
    },
    {
        id: 17,
        title: "Kiznaiver",
        image: "https://upload.wikimedia.org/wikipedia/en/1/1b/Kiznaiver.png",
        rating: "7.3",
        tags: "Drama, Romance, Sci-fi"
    },
    {
        id: 18,
        title: "Steins Gate",
        image: "https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_.jpg",
        rating: "9.0",
        tags: "Drama, Psychological, Sci-fi"
    },
    {
        id: 19,
        title: "Parasyte",
        image: "https://m.media-amazon.com/images/M/MV5BMzg2YjA0NGYtYjQwMS00MDQyLWFlNWMtODVhNTBkYWIyNjE1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: "8.3",
        tags: "Action, Horror, Psychological, Sci-fi"
    },
    {
        id: 20,
        title: "Black Bullet",
        image: "https://m.media-amazon.com/images/M/MV5BNDhhOTM2YzYtMDU0OC00ZDY4LTkyZjAtNDc3MWM4NzZiY2ZhXkEyXkFqcGc@._V1_.jpg",
        rating: "7.0",
        tags: "Action, Mystery, Sci-fi"
    },
    
];

function displayAnimeList(animeArray) {
    const animeList = document.getElementById('anime-list');
    animeList.innerHTML = animeArray.map(anime => `
        <div class="anime-card">
            <img src="${anime.image}" alt="${anime.title}">
            <div class="anime-info">
                <h3>${anime.title}</h3>
                <p>Rating: ${anime.rating}</p>
            </div>
            <div class="anime-tags">
                ${anime.tags}
            </div>
        </div>
    `).join('');
}


document.addEventListener('DOMContentLoaded', () => {
    displayAnimeList(animeData);


    document.getElementById('search-button').addEventListener('click', () => {
        const query = document.getElementById('search').value.toLowerCase();
        const filteredAnime = animeData.filter(anime =>
            anime.title.toLowerCase().includes(query)
        );
        displayAnimeList(filteredAnime);
    });

    document.getElementById('genre-select').addEventListener('change', (event) => {
        const selectedGenre = event.target.value;
        if (selectedGenre === 'all') {
            displayAnimeList(animeData);
        } else {
            const filteredAnime = animeData.filter(anime =>
                anime.tags.toLowerCase().includes(selectedGenre.toLowerCase())
            );
            displayAnimeList(filteredAnime);
        }
    });
});

const carousel = document.querySelector(".carousel");
const arrowBtns = document.querySelectorAll(".wrapper i");
const firstCardWidth = 275; 


arrowBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.id === "left") {
            carousel.scrollLeft -= firstCardWidth;
        } else if (btn.id === "right") {
            carousel.scrollLeft += firstCardWidth;
        }
    });
});

const infiniteScroll = () => {
    const maxScrollLeft = carousel.scrollWidth - carousel.offsetWidth; 
    const currentScrollLeft = carousel.scrollLeft; 
    
    if (currentScrollLeft <= 0) {
        carousel.scrollLeft = maxScrollLeft - 1;
    }
    
    if (currentScrollLeft >= maxScrollLeft) {
        carousel.scrollLeft = 1;
    }
};

carousel.addEventListener("scroll", infiniteScroll);

const autoScroll = () => {
    if(isDragging) return;
    const maxScrollLeft = carousel.scrollWidth - carousel.offsetWidth;
    let newScrollLeft = carousel.scrollLeft + firstCardWidth;

    if (newScrollLeft >= maxScrollLeft) {
        carousel.scrollLeft = 1;
        return;
    }

    carousel.scrollLeft = newScrollLeft;
};

const autoScrollInterval = setInterval(autoScroll, 3000);

let isDragging = false, startX, startScrollLeft;

const dragStart = (e) => {
    isDragging = true;
    carousel.classList.add("dragging");
    startX = e.pageX || e.touches[0].pageX; 
    startScrollLeft = carousel.scrollLeft;
};

const dragging = (e) => {
    if (!isDragging) return; 
    e.preventDefault(); 
    const x = e.pageX || e.touches[0].pageX; 
    const distance = x - startX;
    carousel.scrollLeft = startScrollLeft - distance; 
};

const dragStop = () => {
    isDragging = false;
    carousel.classList.remove("dragging");
};

carousel.addEventListener("scroll", infiniteScroll);

carousel.addEventListener("mousedown", dragStart);
carousel.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);

carousel.addEventListener("touchstart", dragStart);
carousel.addEventListener("touchmove", dragging);
carousel.addEventListener("touchend", dragStop);

document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); 
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});


