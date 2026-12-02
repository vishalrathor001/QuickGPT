# QuickGPT 🤖
## Full-Stack AI Chatbot & Image Generator

QuickGPT is a full-stack AI application that brings AI-powered text conversations and image generation together in one platform. Users can create and manage conversations, ask questions, generate images from text prompts, publish generated images to a community gallery, and purchase additional credits through Stripe.

The application is built with React and Vite on the frontend, Node.js and Express on the backend, and MongoDB for persistent data storage. OpenRouter powers text generation, while ImageKit handles AI image generation and image delivery.
---
## 🌐 Live Demo

**Try QuickGPT:** [Open the Live Application](https://your-live-demo-url.com)

> Replace the placeholder above with the deployed frontend URL before publishing this README.

**Repository:** [QuickGPT on GitHub](https://github.com/vishalrathor001/QuickGPT)
---
## 📸 UI Screenshots

Add the latest screenshots of the deployed application to `docs/screenshots/` and use the filenames below. The current project ZIP does not include these screenshot files, so the image links will display after the files are added.
### Home Page

![QuickGPT Home Page](client/src/assets/home.png)
### AI Chat Interface

![AI Chat Interface](client/src/assets/chat.png)
### AI Image Generation

![AI Image Generation](client/src/assets/image-generation.png)
### Community Gallery

![Community Gallery](client/src/assets/community.png)
### Credit Plans

![Credit Plans](client/src/assets/credits.png)
### Login and Registration

![Authentication Interface](client/src/assets/login.png)
---
## ✨ Features
### AI Conversations

- Generate AI text responses using OpenRouter.
- Select the configured model through the backend environment.
- Continue conversations with recent text-message context.
- Include up to the latest 50 eligible text messages from the selected chat as conversation context.
- Exclude image-generation messages from text conversation context.
- Store user prompts and AI responses in MongoDB.
- Render formatted AI responses using Markdown.
### AI Image Generation

- Generate images from natural-language prompts using ImageKit.
- Encode prompts before constructing ImageKit generation URLs.
- Check ImageKit's intermediate generation responses and retry while the image is being prepared.
- Validate the returned content type before saving the generated image message.
- Display generated images directly in the conversation.
- Optionally publish generated images to the community gallery.
### Chat Management

- Create new conversations.
- Retrieve a user's saved conversations.
- Keep conversation messages in MongoDB.
- Delete conversations.
- Associate conversations with their owning user.
### Community Gallery

- Publish generated images from the chat interface.
- Retrieve published images for the community page.
- Display the generated image and the publishing user's name.
### Authentication and Accounts

- Register and log in with an email and password.
- Hash passwords using bcryptjs.
- Authenticate protected API routes with JSON Web Tokens.
- Keep user credit balances in MongoDB.
### Credit and Payment System

- Start new accounts with 20 credits.
- Charge 1 credit for a successful text-generation request.
- Charge 2 credits for a successful image-generation request.
- Display available credit plans.
- Purchase additional credits through Stripe Checkout.
- Process payment events through a Stripe webhook.
### User Interface

- Responsive React interface.
- Light and dark themes.
- Markdown response rendering.
- Code syntax highlighting with Prism.js.
- Loading states and toast notifications.
- Client-side routing with React Router.
---
## 🛠️ Technology Stack
### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite | Development server and production build |
| Tailwind CSS 4 | Utility-first styling |
| React Router DOM | Client-side navigation |
| Axios | HTTP requests to backend APIs |
| React Context API | Shared application state |
| React Markdown | Rendering formatted AI responses |
| Prism.js | Code syntax highlighting |
| Moment.js | Relative message timestamps |
| React Hot Toast | User notifications |
### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | REST API framework |
| MongoDB | Persistent application database |
| Mongoose | MongoDB object modeling |
| JSON Web Token | Authentication tokens |
| bcryptjs | Password hashing |
| OpenAI SDK | OpenRouter-compatible chat completions |
| Axios | ImageKit generation requests |
| ImageKit | AI image generation and image delivery |
| Stripe | Checkout and payment processing |
| dotenv | Environment variable loading |
| CORS | Cross-origin request middleware |
### External Services

| Service | Usage |
|---|---|
| OpenRouter | AI text generation |
| ImageKit | AI image generation and image hosting |
| MongoDB | Users, chats, messages, and transactions |
| Stripe | Credit purchases and payment events |
| Vercel | Deployment configuration for frontend and backend |
---
## 🧠 AI Generation Workflow
### Text Generation

1. The user selects a conversation and submits a text prompt.
2. The React client sends the prompt and chat ID to `POST /api/message/text`.
3. The backend verifies the user's authentication and available credits.
4. The backend retrieves the conversation belonging to the authenticated user.
5. It selects up to the latest 50 eligible text messages from that conversation.
6. Image messages and messages with unsupported roles or empty content are excluded from the AI context.
7. The current prompt is appended to the conversation history.
8. The backend sends the messages to the configured OpenRouter model.
9. The returned assistant response and current user prompt are saved in MongoDB.
10. One credit is deducted after a successful generation.

The model is configured with the `OPENROUTER_MODEL` environment variable. This allows the model to be changed without hardcoding its identifier in the controller.
### Image Generation

1. The user switches the chat mode to **Image**.
2. The user enters an image prompt and optionally enables community publishing.
3. The client sends the prompt, chat ID, and publishing preference to `POST /api/message/image`.
4. The backend verifies authentication, chat ownership, and the available credit balance.
5. The prompt is URL-encoded and used to construct an ImageKit AI-generation URL.
6. The backend checks the generated image URL for an intermediate response.
7. If ImageKit is still generating the image, the backend retries the request, waiting between checks.
8. The response is validated to ensure that it contains image content.
9. The prompt and generated image URL are saved as messages in MongoDB.
10. Two credits are deducted after successful generation.

The current image-generation controller allows up to 20 checks and waits approximately 3 seconds between intermediate-response checks.
---
## 💳 Credit System

Newly registered users receive **20 credits**.

| Action | Credit Cost |
|---|---:|
| AI text generation | 1 credit |
| AI image generation | 2 credits |
### Available Credit Plans

| Plan | Price (USD) | Credits |
|---|---:|---:|
| Basic | $10 | 100 |
| Pro | $20 | 500 |
| Premium | $30 | 1,000 |

Payments are initiated through Stripe Checkout. The backend creates a pending transaction before redirecting the user to Stripe. Payment events are received through the Stripe webhook endpoint.

> Credit prices and plan details are defined in the backend credit controller. Keep this table synchronized if those values change.
---
## 📁 Project Structure

The project is organized into separate frontend and backend applications.

```text
QuickGPT/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
|   |   |   ├── chat.png
|   │   |   ├── community.png
|   │   |   ├── credits.png
|   │   |   ├── home.png
|   │   |   ├── image-generation.png
|   |   |   ├── login.png
|   |   |   └── .........
|   |   |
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
│   ├── package-lock.json
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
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
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
│   └── vercel.json
│
├── .gitignore
└── README.md
```

> `docs/screenshots/` is the documentation folder referenced by this README. Create it and add the six screenshot files listed above; it was not present in the supplied project ZIP.
### Folder Responsibilities

| Directory | Responsibility |
|---|---|
| `client/` | React frontend, pages, components, assets, and global state |
| `client/src/components/` | Reusable chat and navigation components |
| `client/src/context/` | Shared application state and API helpers |
| `client/src/pages/` | Main application pages |
| `docs/screenshots/` | README screenshots and project documentation images |
| `server/` | Express application and backend configuration |
| `server/configs/` | Database and ImageKit configuration |
| `server/controllers/` | Request handling and application logic |
| `server/middlewares/` | Authentication middleware |
| `server/models/` | Mongoose database schemas |
| `server/routes/` | Backend API route definitions |
---
## ⚙️ Installation and Setup
### Prerequisites

Install the following before running the project:

- Node.js (LTS version recommended)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git
- A code editor such as Visual Studio Code

Create accounts and obtain credentials for the external services used by the application:

- OpenRouter
- ImageKit
- Stripe
- MongoDB Atlas, if using a hosted database
### 1. Clone the Repository

```bash
git clone https://github.com/vishalrathor001/QuickGPT.git
cd QuickGPT
```
### 2. Configure the Backend

Open a terminal and move into the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server/` directory.

Add the following environment variables:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=your_openrouter_model_id

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Replace each placeholder with the corresponding value from your service provider. Do not use the example text as an actual credential.

Start the backend development server:

```bash
npm run server
```

The backend runs on the configured `PORT`, or port `3000` if no port is specified.
### 3. Configure the Frontend

Open a second terminal and move into the client directory:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the `client/` directory:

```env
VITE_SERVER_URL=http://localhost:3000
```

For local development, this points the frontend to the local Express server. Update it to your deployed backend URL when configuring the production frontend.

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal.
### 4. Run Both Applications

Keep both terminals running:

| Application | Command | Default local address |
|---|---|---|
| Backend | `npm run server` (inside `server/`) | `http://localhost:3000` |
| Frontend | `npm run dev` (inside `client/`) | Vite's displayed local URL |
---
## 🔑 Environment Variables
### Backend Variables

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express server |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `OPENROUTER_API_KEY` | API key used to authenticate with OpenRouter |
| `OPENROUTER_MODEL` | OpenRouter model identifier used for text generation |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public key |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint used for image generation |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key for client-side Stripe integration, if used |
| `STRIPE_SECRET_KEY` | Stripe secret key used by the backend |
| `STRIPE_WEBHOOK_SECRET` | Secret used to verify Stripe webhook signatures |
### Frontend Variables

| Variable | Description |
|---|---|
| `VITE_SERVER_URL` | Base URL of the backend API |

Vite exposes variables prefixed with `VITE_` to frontend code. Never put private API keys, database credentials, JWT secrets, or Stripe secret keys in frontend environment variables.
---
## 🔌 Backend API Reference

All endpoints are served by the Express backend.
### User Routes — `/api/user`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/register` | No | Register a new account |
| POST | `/login` | No | Log in to an account |
| GET | `/data` | Yes | Retrieve the authenticated user's data |
| GET | `/published-images` | No | Retrieve images published to the community |
### Chat Routes — `/api/chat`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/create` | Yes | Create a new conversation |
| GET | `/get` | Yes | Retrieve the authenticated user's conversations |
| POST | `/delete` | Yes | Delete a conversation owned by the user |
### Message Routes — `/api/message`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/text` | Yes | Generate an AI text response |
| POST | `/image` | Yes | Generate an AI image |
### Credit Routes — `/api/credit`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/plan` | No | Retrieve available credit plans |
| POST | `/purchase` | Yes | Create a Stripe Checkout session |
### Stripe Webhook

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/stripe` | Receives and verifies Stripe webhook events |

Protected endpoints require the JWT token in the `Authorization` request header.
---
## 🗄️ Database Models

QuickGPT uses MongoDB with Mongoose schemas.
### User Model

Stores account and credit information.

| Field | Description |
|---|---|
| `name` | User's display name |
| `email` | User's email address |
| `password` | Hashed password |
| `credits` | Available generation credits; defaults to 20 |
### Chat Model

Stores conversations and their messages.

| Field | Description |
|---|---|
| `userId` | ID of the conversation owner |
| `userName` | Name associated with the conversation |
| `name` | Conversation name |
| `messages` | Array of user and assistant messages |
| `messages.role` | Message role, such as `user` or `assistant` |
| `messages.content` | Text content or generated image URL |
| `messages.timestamp` | Message timestamp |
| `messages.isImage` | Identifies image-generation messages |
| `messages.isPublished` | Indicates whether an image is published |

The Chat schema also uses Mongoose timestamps for document creation and update dates.
### Transaction Model

Stores credit-purchase information.

| Field | Description |
|---|---|
| `userId` | User associated with the purchase |
| `planId` | Selected credit plan |
| `amount` | Payment amount |
| `credits` | Credits included in the plan |
| `isPaid` | Payment status |
---
## 💳 Stripe Payment Flow

1. The authenticated user selects a credit plan.
2. The backend validates the selected plan.
3. A pending transaction is created in MongoDB.
4. The backend creates a Stripe Checkout session.
5. The frontend redirects the user to the Checkout URL.
6. Stripe sends a signed webhook event to `/api/stripe`.
7. The backend verifies the webhook signature.
8. The backend retrieves the related Checkout session and transaction.
9. Credits are added to the associated user account when the payment event is accepted.

For local payment testing, configure Stripe webhook forwarding to your local backend and use Stripe's test credentials. For production, configure the webhook endpoint in the Stripe Dashboard.
---
## 🚀 Deployment

The repository includes Vercel configuration files for both applications:

- `client/vercel.json` — frontend routing rewrite configuration.
- `server/vercel.json` — backend deployment configuration.
### Frontend Deployment

1. Import the repository into Vercel.
2. Set the frontend project root directory to `client`.
3. Configure `VITE_SERVER_URL` with the deployed backend URL.
4. Deploy the frontend.
5. Add the deployed frontend URL to the backend's allowed CORS origins when production CORS restrictions are configured.
### Backend Deployment

1. Deploy the `server` directory using the selected hosting provider.
2. Configure all required backend environment variables in the hosting dashboard.
3. Ensure the MongoDB connection string points to the intended database.
4. Configure the Stripe webhook URL as `https://your-backend-domain.com/api/stripe`.
5. Add the frontend deployment URL to the backend's CORS configuration.
6. Verify the backend health route at `/`.

Do not commit production `.env` files to the repository.
---
## 🔒 Security Notes

- Keep `.env` files out of version control.
- Never expose private service credentials in frontend code.
- Use a strong, unique `JWT_SECRET`.
- Keep the OpenRouter, ImageKit, MongoDB, and Stripe credentials private.
- Verify Stripe webhook signatures using the configured webhook secret.
- Use HTTPS for deployed applications.
- Restrict production CORS to trusted frontend origins.
- Rotate credentials immediately if they are accidentally exposed.
---
## 🧪 Available Scripts
### Client (`client/package.json`)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production frontend build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |
### Server (`server/package.json`)

| Command | Description |
|---|---|
| `npm run server` | Start the backend using Nodemon |
| `npm start` | Start the backend using Node.js |
---
## 🛣️ Future Improvements

Potential areas for future development include:

- Atomic credit reservation and refund handling.
- Idempotent Stripe webhook processing.
- Improved request validation and API error responses.
- More robust rate limiting and production CORS configuration.
- Streaming AI responses.
- Conversation renaming and search.
- Regeneration of previous AI responses.
- Automated backend and frontend tests.
- API documentation.
- Pagination for conversations and community images.
---
## 👨‍💻 Author

**Vishal Kumar**

- GitHub: [@vishalrathor001](https://github.com/vishalrathor001)
---
## ⭐ Support

If you find QuickGPT useful or interesting, consider giving the repository a star.

Suggestions, feedback, and contributions are welcome.