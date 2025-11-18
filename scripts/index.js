const allVideoGames = [
    {
        id: 1,
        title: "The Legend of Zelda: Breath of the Wild",
        description: "An open-world action adventure game set in a vast, beautiful world.",
        price: 49.99,
        releaseYear: 2017,
        stock: 12,
        platforms: ["Nintendo Switch", "Wii U"],
        manufacturer: "Nintendo",
        genre: "Action-Adventure",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg"
    },
    {
        id: 2,
        title: "Red Dead Redemption 2",
        description: "Epic tale of life in America at the dawn of the modern age.",
        price: 59.99,
        releaseYear: 2018,
        stock: 8,
        platforms: ["PS4", "Xbox One", "PC"],
        manufacturer: "Rockstar Games",
        genre: "Open-World / Western",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg"
    },
    {
        id: 3,
        title: "Elden Ring",
        description: "A vast world full of danger, magic, and mystery, from the creators of Dark Souls.",
        price: 54.99,
        releaseYear: 2022,
        stock: 15,
        platforms: ["PS4", "PS5", "Xbox One", "Xbox Series X/S", "PC"],
        manufacturer: "FromSoftware / Bandai Namco",
        genre: "Action RPG",
        coverImage: "https://preview.redd.it/i-updated-the-cover-of-elden-ring-to-include-the-two-main-v0-9jr2a68dx24b1.png?width=640&crop=smart&auto=webp&s=caf0ddf6b30f635cb215b24c0437ef1b4b6f68a7"
    },
    {
        id: 4,
        title: "Hogwarts Legacy",
        description: "An immersive, open-world action RPG set in the world of Harry Potter.",
        price: 49.99,
        releaseYear: 2023,
        stock: 10,
        platforms: ["PS5", "PS4", "Xbox Series X/S", "Xbox One", "PC"],
        manufacturer: "Warner Bros. / Avalanche Software",
        genre: "RPG / Fantasy",
        coverImage: "https://i.redd.it/w87c6sq870ke1.jpeg"
    },
    {
        id: 5,
        title: "Stray",
        description: "Play as a lost cat in a cyberpunk city, solving puzzles and uncovering secrets.",
        price: 29.99,
        releaseYear: 2022,
        stock: 20,
        platforms: ["PC", "PS4", "PS5"],
        manufacturer: "BlueTwelve Studio / Annapurna Interactive",
        genre: "Adventure / Puzzle",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/f/f1/Stray_cover_art.jpg"
    },
    {
        id: 6,
        title: "Cyberpunk 2077",
        description: "Futuristic open-world RPG with deep customization and narrative choices.",
        price: 39.99,
        releaseYear: 2020,
        stock: 5,
        platforms: ["PC", "PS5", "Xbox Series X/S"],
        manufacturer: "CD Projekt Red",
        genre: "RPG / Sci-Fi",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg"
    },
    {
        id: 7,
        title: "Super Mario Odyssey",
        description: "Mario explores vast 3D kingdoms on a globe-trotting journey.",
        price: 44.99,
        releaseYear: 2017,
        stock: 14,
        platforms: ["Nintendo Switch"],
        manufacturer: "Nintendo",
        genre: "Platformer",
        coverImage: "https://img.redbull.com/images/c_crop,x_1560,y_0,h_3574,w_2859/c_fill,w_450,h_600/q_auto,f_auto/redbullcom/2017/10/26/c12d0d43-4943-4cd3-ab1b-3cf654452046/super-mario-odyssey-5-secrets"
    },
    {
        id: 8,
        title: "God of War (2018)",
        description: "Kratos embarks on a journey with his son Atreus in a world of Norse gods.",
        price: 49.99,
        releaseYear: 2018,
        stock: 7,
        platforms: ["PS4", "PC"],
        manufacturer: "Sony Santa Monica",
        genre: "Action / Adventure",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg"
    },
    {
        id: 9,
        title: "The Witcher 3: Wild Hunt",
        description: "An open-world RPG where you hunt monsters, make difficult choices, and explore a rich fantasy world.",
        price: 34.99,
        releaseYear: 2015,
        stock: 11,
        platforms: ["PC", "PS4", "Xbox One", "Nintendo Switch"],
        manufacturer: "CD Projekt Red",
        genre: "RPG",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Witcher_3_cover_art.jpg/250px-Witcher_3_cover_art.jpg"
    },
    {
        id: 10,
        title: "Horizon Forbidden West",
        description: "Aloy returns in a post-apocalyptic world filled with robotic creatures.",
        price: 59.99,
        releaseYear: 2022,
        stock: 9,
        platforms: ["PS5", "PS4"],
        manufacturer: "Guerrilla Games / Sony",
        genre: "Action / RPG",
        coverImage: "https://upload.wikimedia.org/wikipedia/en/6/69/Horizon_Forbidden_West_cover_art.jpg"
    }
];


const productListBox = document.querySelector("div.product-list");
allVideoGames.forEach(videoGame => {
    productListBox.innerHTML += Product(videoGame);
})