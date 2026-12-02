# QuickGPT 🤖

## AI Chatbot & Image Generator

QuickGPT is a full-stack AI-powered application that combines intelligent conversations and AI image generation in one platform.

Users can interact with AI, create and manage conversations, generate images from text prompts, publish their creations in a community gallery, and purchase additional credits through Stripe.

The application provides a modern, responsive interface with user authentication and a credit-based usage system.

---

## 🌐 Live Demo

**Try QuickGPT:** [Visit Live Application](https://your-live-demo-url.com)

> Replace the URL above with your actual deployed frontend URL.

---

## 📸 UI Screenshots

### Home Page
![QuickGPT Home Page](docs/screenshots/home.png)

### AI Chat Interface
![AI Chat Interface](docs/screenshots/chat.png)

### AI Image Generation
![AI Image Generation](docs/screenshots/image-generation.png)

### Community Gallery
![Community Gallery](docs/screenshots/community.png)

### Credit Plans
![Credit Plans](docs/screenshots/credits.png)

### Login and Registration
![Authentication](docs/screenshots/login.png)

---

## ✨ Features

- **AI Chat:** Generate intelligent responses using OpenRouter.
- **AI Image Generation:** Generate images from text prompts using ImageKit.
- **Chat Management:** Create, view, and delete conversations.
- **Community Gallery:** Explore and publish AI-generated images.
- **User Authentication:** Register and log in using JWT authentication.
- **Credit Management:** Track credits consumed by AI operations.
- **Payment Integration:** Purchase additional credits through Stripe.
- **Responsive UI:** Modern interface with light and dark themes.
- **Markdown Support:** Display formatted AI responses with syntax highlighting.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| Vite | Development and build tool |
| Tailwind CSS 4 | Styling |
| React Router DOM | Client-side navigation |
| Axios | API communication |
| React Context API | Global state management |
| React Markdown | Markdown rendering |
| Prism.js | Code syntax highlighting |
| Moment.js | Date formatting |
| React Hot Toast | Notifications |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| JSON Web Token | Authentication |
| Bcrypt.js | Password hashing |
| OpenAI SDK | OpenRouter communication |
| Axios | HTTP requests |
| ImageKit | Image generation and storage |
| Stripe | Payment processing |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

### External Services

- **OpenRouter:** AI text generation.
- **ImageKit:** AI image generation and image hosting.
- **MongoDB:** Persistent data storage.
- **Stripe:** Payment processing.

---

## 📁 Project Structure

The project follows a separated frontend and backend architecture.

    QuickGPT/
    │
    ├── client/
    │   ├── public/
    │   ├── src/
    │   │   ├── assets/
    │   │   ├── components/
    │   │   │   ├── ChatBox.jsx
    │   │   │   ├── Message.jsx
    │   │   │   └── Sidebar.jsx
    │   │   ├── context/
    │   │   │   └── AppContext.jsx
    │   │   ├── pages/
    │   │   │   ├── Community.jsx
    │   │   │   ├── Credits.jsx
    │   │   │   ├── Loading.jsx
    │   │   │   └── Login.jsx
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   ├── .gitignore
    │   ├── eslint.config.js
    │   ├── index.html
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── vercel.json
    │   └── vite.config.js
    │
    ├── docs/
    │   └── screenshots/
    │       ├── chat.png
    │       ├── community.png
    │       ├── credits.png
    │       ├── home.png
    │       ├── image-generation.png
    │       └── login.png
    │
    ├── server/
    │   ├── configs/
    │   │   ├── db.js
    │   │   └── imageKit.js
    │   ├── controllers/
    │   │   ├── chatController.js
    │   │   ├── creditController.js
    │   │   ├── messageController.js
    │   │   ├── userController.js
    │   │   └── webhooks.js
    │   ├── middlewares/
    │   │   └── auth.js
    │   ├── models/
    │   │   ├── Chat.js
    │   │   ├── Transaction.js
    │   │   └── User.js
    │   ├── routes/
    │   │   ├── chatRoutes.js
    │   │   ├── creditRoutes.js
    │   │   ├── messageRoutes.js
    │   │   └── userRoutes.js
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── server.js
    │   └── vercel.json
    │
    ├── .gitignore
    └── README.md

### Folder Responsibilities

- **client:** React frontend and application interface.
- **docs:** Project documentation and UI screenshots.
- **server:** Backend APIs, database models, authentication, and integrations.

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB
- Git
- VS Code or another code editor

You will also need API credentials for OpenRouter, ImageKit, and Stripe.

### 1. Clone the Repository

    git clone https://github.com/vishalrathor001/QuickGPT.git

    cd QuickGPT

### 2. Backend Setup

Navigate to the server directory:

    cd server

Install dependencies:

    npm install

Create a `.env` file inside the `server` directory.

Add the following variables:

    PORT=3000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret

    OPENROUTER_API_KEY=your_openrouter_api_key

    IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
    IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
    IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

    STRIPE_SECRET_KEY=your_stripe_secret_key
    STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

Start the backend:

    npm run server

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

    cd client

Install dependencies:

    npm install

Create a `.env` file inside the `client` directory:

    VITE_SERVER_URL=http://localhost:3000

Start the frontend:

    npm run dev

Open the local URL provided by Vite in your browser.

---

## 🔑 Environment Variables

| Variable | Location | Description |
|---|---|---|
| PORT | Server | Backend port |
| MONGODB_URI | Server | MongoDB connection string |
| JWT_SECRET | Server | JWT signing secret |
| OPENROUTER_API_KEY | Server | OpenRouter API key |
| IMAGEKIT_PUBLIC_KEY | Server | ImageKit public key |
| IMAGEKIT_PRIVATE_KEY | Server | ImageKit private key |
| IMAGEKIT_URL_ENDPOINT | Server | ImageKit URL endpoint |
| STRIPE_SECRET_KEY | Server | Stripe secret key |
| STRIPE_WEBHOOK_SECRET | Server | Stripe webhook secret |
| VITE_SERVER_URL | Client | Backend API URL |

**Security:** Never upload `.env` files, API keys, database credentials, or payment secrets to GitHub.

---

## 🔄 Application Workflow

### 1. User Authentication

- Users register or log in.
- Passwords are hashed using Bcrypt.js.
- JWT tokens are generated after successful authentication.
- Protected backend routes verify authentication tokens.

### 2. AI Text Generation

- Users enter a prompt in the chat interface.
- The frontend sends the request to the backend.
- The backend communicates with OpenRouter.
- The generated response is stored in MongoDB.
- One credit is deducted for successful text generation.

### 3. AI Image Generation

- Users submit an image-generation prompt.
- The backend generates an image using ImageKit.
- The generated image is uploaded and stored.
- The image URL is saved in the conversation.
- Two credits are deducted for successful image generation.

### 4. Community Gallery

- Users can publish generated images.
- Published images are retrieved from MongoDB.
- The community page displays published creations.

### 5. Credit Purchase

- Users select a credit plan.
- The backend creates a transaction.
- Stripe Checkout processes the payment.
- The Stripe webhook handles successful payment events.
- Purchased credits are added to the user's account.

---

## 💳 Credit System

New users receive 20 initial credits.

| Action | Credit Cost |
|---|---:|
| AI Text Generation | 1 credit |
| AI Image Generation | 2 credits |

### Available Credit Plans

| Plan | Price | Credits |
|---|---:|---:|
| Basic | $10 | 100 |
| Pro | $20 | 500 |
| Premium | $30 | 1000 |

Payments are processed through Stripe Checkout.

---

## 🔌 Backend API Endpoints

### User Routes – `/api/user`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| GET | `/data` | Retrieve user data |
| GET | `/published-images` | Retrieve published images |

### Chat Routes – `/api/chat`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/create` | Create a conversation |
| GET | `/get` | Retrieve conversations |
| POST | `/delete` | Delete a conversation |

### Message Routes – `/api/message`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/text` | Generate an AI text response |
| POST | `/image` | Generate an AI image |

### Credit Routes – `/api/credit`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/plan` | Retrieve credit plans |
| POST | `/purchase` | Create a Stripe Checkout session |

### Stripe Webhook

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/stripe` | Process Stripe payment events |

---

## 🗄️ Database Models

QuickGPT uses MongoDB and Mongoose for database management.

### User

Stores user information:

- Name
- Email
- Hashed password
- Available credits

### Chat

Stores conversation information:

- User ID
- User name
- Conversation name
- Messages
- Message timestamps
- Image and publishing information

### Transaction

Stores payment information:

- User ID
- Plan ID
- Payment amount
- Credits purchased
- Payment status

---

## 🚀 Future Enhancements

- Streaming AI responses.
- Improved conversation memory and context.
- Conversation search and renaming.
- Regenerate AI responses.
- Improved error handling and validation.
- Chat and gallery pagination.
- Automated testing and API documentation.

---

## 👨‍💻 Author

**Vishal Kumar**

GitHub: [@vishalrathor001](https://github.com/vishalrathor001)

---

## ⭐ Support

If you find QuickGPT useful or interesting, consider giving the repository a star!

Contributions, suggestions, and feedback are welcome.