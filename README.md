Project Title: E-Books
A full-stack e-books application with a dynamic subscription model.

🚀 Key Features
User Authentication: Secure login and signup functionality to manage user access.

Dynamic Content Access: Content visibility changes dynamically based on the user's login and subscription status.

Subscription Model: Users can access exclusive e-books by subscribing to a premium plan.

Intuitive UI/UX: A clean, responsive design for a seamless browsing experience on any device.

Home Page (Logged Out): A view of the website as a guest, showing only free books.

<img width="2552" height="1449" alt="image" src="https://github.com/user-attachments/assets/54cfe20e-36d6-476d-a9a9-0f1b08327e71" />
<img width="2537" height="1458" alt="image" src="https://github.com/user-attachments/assets/8ff59854-6bc6-4110-a245-9de452b98d67" />


When a user logged out, it will be redirected to signup/login page to access premium e-books.

🛠️ Tech Stack
Frontend
React.js: For building a fast and responsive user interface.
TailwindCSS

Backend
Node.js
Express.js
MongoDB



📦 How to Run the Project Locally
Follow these steps to set up and run the project on your machine.

Prerequisites
Node.js
MongoDB (local or cloud-hosted instance)

Installation
Clone the repository:
Bash: git clone https://github.com/Amitooo1/E-Books.git
Navigate to the project directory:

Bash: cd frontend 
Install dependencies for both the client and server:

Bash:
npm install
Create a .env file in the root directory and add your environment variables.

MONGO_URI=[Your MongoDB Connection String]
PORT=[YOUR_PORT}

Start the backend server:

Bash: npm start
In a new terminal, navigate to the client folder and start the frontend development server:

Bash:
cd frontend
npm run dev
The application should now be running on http://localhost:3000.
