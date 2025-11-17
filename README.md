Inventory Management System

A full-stack inventory management web application built using ASP.NET Core 7 for the backend and React + Tailwind CSS for the frontend, with data stored persistently in a JSON file instead of a traditional database.
This project was developed as part of the Organia Innovation Labs – dotnet Developer Internship Technical Assessment.

🚀 Project Overview

This application allows users to manage products and categories, view inventory summaries, and perform CRUD operations using a clean and responsive UI.
All data (products + categories) are stored in a single data.json file and read/written through the ASP.NET backend.
The frontend communicates via REST APIs, ensuring complete separation of concerns and clean architecture.

🧩 Core Features
🔵 Dashboard

Total Products
Total Categories
Low Stock Products (stock < 5)
Active Products

🔵 Product Management

View all products (table)
Add new product
Edit product
Delete product
Search product
Filter by category
Status indicator (Active → green, Inactive → red)
Confirmation popup for delete

🔵 Category Management

Add, edit & delete categories
Products must belong to a valid category
Categories stored in JSON file

🔵 Data Handling

JSON file used as local database
Persistent data storage
Full CRUD REST API for:
/api/products
/api/categories

🔵 Responsiveness

Fully responsive for desktop and tablet
Sidebar collapsible (optional)

🛠️ Technologies Used
Frontend

React.js
Tailwind CSS
Axios / Fetch API
React State / custom hooks

Backend

ASP.NET Core 7
C#
System.Text.Json

Storage

JSON file (data.json)

Version Control

Git & GitHub (required)

📁 Project Folder Structure
inventory-management/
 ├── backend/
 │   ├── Controllers/
 │   ├── Models/
 │   ├── Services/
 │   ├── data.json
 │   └── Program.cs
 ├── frontend/
 │   ├── src/
 │   │   ├── components/
 │   │   ├── pages/
 │   │   ├── App.js
 │   │   └── index.js
 │   ├── public/
 ├── README.md
 └── package.json

⚙️ Backend Setup Instructions (ASP.NET Core)
1. Navigate to backend:
cd backend

2. Restore dependencies:
dotnet restore

3. Run the backend:
dotnet run


Default URL will be:

http://localhost:5258/api/categories
http://localhost:5258/api/products

💻 Frontend Setup Instructions (React + Tailwind)
1. Navigate to frontend:
cd frontend

2. Install dependencies:
npm install

3. Start the development server:
npm start


App will run at:

http://localhost:3000/

🔗 How to Run the Project Together

Start backend first (dotnet run)

Start frontend (npm start)

Frontend will load dashboard data through backend API

All CRUD operations perform read/write on data.json

🔌 API Endpoints
📦 Products
GET     /api/products
POST    /api/products
PUT     /api/products/{id}
DELETE  /api/products/{id}

🏷️ Categories
GET     /api/categories
POST    /api/categories
PUT     /api/categories/{id}
DELETE  /api/categories/{id}

🖼️ Screenshots

Add your screenshots like this:

/frontend/public/screenshots/Categories.jpg
/frontend/public/screenshots/Dashboard.jpg
/frontend/public/screenshots/Products.jpg
/frontend/public/screenshots/Edit Products.jpg


Example markdown:

![Categories](./public/screenshots/Categories.jpg)
![Dashboard](./public/screenshots/Dashboard.jpg)
![Products](./public/screenshots/Products.jpg)
![Edit Product](./public/screenshots/EditProduct.jpg)


🚀 Future Improvements

Add login system
Add chart-based analytics
Add product image upload
Move from JSON to database (SQL Server or MongoDB)
Implement unit tests
Add dark mode

👤 Author

Developed by: T.Kobikan
Purpose: Organia Innovation Labs Internship Assessment

🎉 Thank You!

This project showcases skills in backend development, API design, React UI, and full-stack integration using JSON-based persistence.