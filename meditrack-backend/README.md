# MediTrack - Pharmacy API

A scalable REST API with Role-Based Access Control for managing pharmacy inventory. 

## 🚀 Technologies Used
* Node.js & Express.js
* MongoDB & Mongoose
* JWT Authentication & bcryptjs

## ⚙️ Installation & Setup
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file in the root directory with the following:
   \`PORT=5000\`
   \`MONGO_URI=your_mongodb_connection_string\`
   \`JWT_SECRET=your_secret_key\`
4. Run `npm run dev` to start the development server.

## 📚 API Documentation
* **Auth:** * `POST /api/v1/auth/register` (Register User/Admin)
  * `POST /api/v1/auth/login` (Login & Receive JWT)
* **Medicines (CRUD):**
  * `GET /api/v1/medicines` (Public/Logged-in Users)
  * `POST /api/v1/medicines` (Admin Only)
  * `PUT /api/v1/medicines/:id` (Admin Only)
  * `DELETE /api/v1/medicines/:id` (Admin Only)

*(Note: Provide a link to your exported Postman Collection or Swagger UI here)*

## 📈 Scalability Note
To ensure this backend can scale for a large enterprise pharmacy, the following strategies would be implemented:
1. **Caching:** Implement Redis to cache the `GET /api/v1/medicines` route to reduce database query loads for frequently accessed inventory.
2. **Database Indexing:** Create MongoDB indexes on the `name` and `category` fields to speed up search queries as the collection grows.
3. **Load Balancing & Microservices:** As traffic increases, the authentication service could be decoupled from the inventory service into separate microservices, managed by a load balancer (like NGINX) and containerized using Docker.