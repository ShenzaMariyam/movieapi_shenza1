📘 Movie Collection Display API
📌 1. About the Collection

This movie collection includes a mix of timeless classics and modern hits across different genres.
The selection highlights movies that are memorable for their storytelling, visuals, or cultural impact.
It represents a balanced blend of Drama, Sci-Fi, Action, and Thriller films.

📌 2. Project Description

The Movie Collection Display API is a Node.js + Express application that provides movie data through three API endpoints and a simple frontend page.
The frontend fetches data from these endpoints and displays it dynamically using HTML, CSS, and JavaScript.

Technologies Used:

Node.js

Express.js

HTML / CSS / JavaScript (Fetch API)

📌 3. Genres Available

Your movie collection includes the following genres:

Drama

Action

Sci-Fi

Thriller

(Add others if you included more)

📌 4. Project Structure
movie-collection-api/
├─ public/
│  ├─ index.html
│  └─ style.css
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md

📌 5. API Documentation
GET /movies

Method: GET
Description: Returns a list of all movies in the collection.
Sample Response:

[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  }
]

GET /movies/classics

Method: GET
Description: Returns only classic movies (released before 2000 or marked as classic).
Sample Response:

[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  }
]

GET /movies/genres

Method: GET
Description: Returns all unique genres with movie counts.
Sample Response:

{
  "genres": [
    { "name": "Drama", "movieCount": 2 },
    { "name": "Action", "movieCount": 2 },
    { "name": "Sci-Fi", "movieCount": 1 }
  ]
}

📌 6. Installation & Setup Instructions
1️⃣ Clone the Repository
git clone <your-repository-url>

2️⃣ Navigate into the Project Folder
cd movie-collection-api

3️⃣ Install Dependencies
npm install

4️⃣ Start the Server
node server.js

5️⃣ Access the API Endpoints

Open your browser:

All Movies → http://localhost:3000/movies

Classic Movies → http://localhost:3000/movies/classics

Genres List → http://localhost:3000/movies/genres

6️⃣ Open the Frontend

Visit:

http://localhost:3000

📌 7. Features

✔ Node.js + Express backend
✔ Three fully working GET API endpoints
✔ Dynamic frontend using fetch()
✔ Movies displayed with title, genre, year, classic badge, director
✔ Genres table with unique genre statistics
✔ Static webpage served through Express
✔ Clean code, comments, and structured folders

📌 8. GitHub Repository Link

🔗 Your GitHub Link: 

📌 9. Author Information

Name: Shenza Mariyam