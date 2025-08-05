// Array of song objects. Add at least 5 songs with title, artist, and genre properties.
const songs = [
    { title: "Hooked on a Feeling", artist: "Blue Swede", genre: "Pop" },
    { title: "Moonage Daydream", artist: "David Bowie", genre: "Rock" },
    { title: "I Want You Back", artist: "The Jackson 5", genre: "Pop" },
    { title: "Spirit in the Sky", artist: "Norman Greenbaum", genre: "Rock" },
    { title: "Cherry Bomb", artist: "The Runaways", genre: "Rock" },
    { title: "Escape (The Piña Colada Song)", artist: "Rupert Holmes", genre: "Pop" },
    { title: "O-O-H Child", artist: "The Five Stairsteps", genre: "R&B" },
    { title: "Ain't No Mountain High Enough", artist: "Marvin Gaye & Tammi Terrell", genre: "R&B" },
    { title: "Come and Get Your Love", artist: "Redbone", genre: "Rock" },
    { title: "I'm Not in Love", artist: "10cc", genre: "Pop" },
    { title: "Fooled Around and Fell in Love", artist: "Elvin Bishop", genre: "Rock" }
];

// ✅ Appending 5 more songs using .push()
songs.push(
    { title: "Brandy (You're a Fine Girl)", artist: "Looking Glass", genre: "Rock" },
    { title: "Dancing in the Moonlight", artist: "King Harvest", genre: "Pop" },
    { title: "Superstition", artist: "Stevie Wonder", genre: "R&B" },
    { title: "Mr. Blue Sky", artist: "Electric Light Orchestra", genre: "Rock" },
    { title: "Let's Stay Together", artist: "Al Green", genre: "R&B" }
);

// Object containing each Guardian's preferred genre
const guardians = {
    "Star-Lord": "Rock",
    "Gamora": "Pop",
    "Drax": "R&B",
    "Rocket": "Rock",
    "Groot": "Pop"
};

// Function to generate playlist based on preferred genre
function generatePlaylist(guardians, songs) {
    // Get the target container from the DOM
    const container = document.getElementById("playlists");

    // Use map to generate playlists for each guardian
    Object.entries(guardians).map(([guardian, genre]) => {
        // Filter songs based on genre
        const playlist = songs.filter(song => song.genre === genre);

        // Create elements to display playlist
        const guardianDiv = document.createElement("div");
        const heading = document.createElement("h3");
        heading.textContent = `${guardian}'s Playlist (${genre})`;

        const ul = document.createElement("ul");
        playlist.forEach(song => {
            const li = document.createElement("li");
            li.textContent = `${song.title} by ${song.artist}`;
            ul.appendChild(li);
        });

        guardianDiv.appendChild(heading);
        guardianDiv.appendChild(ul);
        container.appendChild(guardianDiv);
    });
}

// Call generatePlaylist and display the playlists for each Guardian
generatePlaylist(guardians, songs);


