# Recipe Sharing Backend

![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

A robust and secure RESTful API for a Recipe Sharing application. This backend allows users to register, login, and manage their favorite recipes with full CRUD capabilities. Built with scalability and security in mind.

## 🚀 Features

- **User Authentication**: Secure user registration and login using JSON Web Tokens (JWT).
- **Password Security**: User passwords are hashed using `bcryptjs` for maximum security.
- **Recipe Management**:
  - Create new recipes with detailed instructions and ingredients from descriptions.
  - Read all recipes or filter by the logged-in user.
  - Update existing recipes.
  - Delete recipes.
- **Authorization**: Protected routes ensure only authenticated users can manage recipes.
- **Data Validation**: Input validation to ensure data integrity.

## 🛠️ Technical Requirements

To run this project locally, you will need:

- **Node.js**: v14+ recommended (Developed with v20+).
- **MongoDB**: Local installation or MongoDB Atlas connection string.
- **npm** or **yarn**: Package manager.

## ⚙️ Setup and Usage

Follow these steps to get the server up and running:

1.  **Clone the Repository**

    ```bash
    git clone https://github.com/yourusername/recipe-sharing-backend.git
    cd recipe-sharing-backend
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory and add the following variables:

    ```env
    PORT=3000
    MONGO_URI=mongodb://localhost:27017/recipe-sharing # Or your Atlas URI
    JWT_SECRET=your_super_secret_key
    ```

    _(Note: Adjust `MONGO_URI` and `JWT_SECRET` as needed)_

4.  **Start the Server**
    - **Development Mode** (with nodemon):
      ```bash
      npm run dev
      ```
    - **Production Mode**:
      ```bash
      npm start
      ```

5.  **Verify Operation**
    Open your browser or an API client (like Postman / ThunderClient) and visit:
    ```
    http://localhost:3000
    ```
    You should see: `Welcome to recipe sharing backend`.

## 📡 API Endpoints

### User Authentication

| Method | Endpoint                  | Description            | Auth Required |
| :----- | :------------------------ | :--------------------- | :-----------: |
| `POST` | `/api/auth/user/register` | Register a new user    |      ❌       |
| `POST` | `/api/auth/user/login`    | Login an existing user |      ❌       |

**Example Request (Register/Login):**

```json
{
  "username": "chef_john",
  "password": "secretpassword123"
}
```

---

### Recipe Management

| Method   | Endpoint            | Description                    | Auth Required |
| :------- | :------------------ | :----------------------------- | :-----------: |
| `GET`    | `/api/recipe`       | Get all recipes                |      ❌       |
| `GET`    | `/api/recipe/owner` | Get recipes for logged-in user |      ✅       |
| `POST`   | `/api/recipe`       | Create a new recipe            |      ✅       |
| `PUT`    | `/api/recipe/:id`   | Update a recipe by ID          |      ✅       |
| `DELETE` | `/api/recipe/:id`   | Delete a recipe by ID          |      ✅       |

**Example Request (Create Recipe):**

```json
{
  "title": "Spicy Tomato Rice",
  "description": "A popular South Indian dish made with rice, tomatoes, and spices.",
  "instructions": "1. Cook rice. 2. Sauté spices and tomatoes. 3. Mix cooked rice with the tomato mixture.",
  "image": "https://example.com/tomato-rice.jpg"
}
```

---

## 📂 Project Structure

```
recipe-sharing-backend/
├── config/             # Database connection configuration
├── controllers/        # Business logic for routes
├── middlewares/        # Custom middlewares (auth, error handling)
├── models/             # Mongoose schemas (User, Recipe)
├── routes/             # API route definitions
├── utils/              # Helper functions (hashing, tokens)
├── .env                # Environment variables
├── app.http            # REST client test file
├── index.js            # Entry point of the application
└── package.json        # Project metadata and dependencies
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any improvements.

## 📄 License

This project is licensed under the ISC License.
