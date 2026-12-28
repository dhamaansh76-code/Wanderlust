**WANDERLUST** 

An Airbnb-inspired full-stack web application for listing and reviewing places to stay. Built with Node.js, Express, MongoDB and server-rendered EJS templates.

**FEATURES**

- Create, view, edit and delete property listings
- User signup, login and logout with Passport.js
- Only a listing’s owner can edit or delete it
- Star ratings and comments; only the author can delete a review
- Image uploads stored on Cloudinary
- Location maps with Mapbox geocoding
- Server-side validation with Joi, flash messages and an error page
- Sessions stored in MongoDB

**TECH START**
 Frontend , EJS, Bootstrap 5, CSS, JavaScript 
 Backend , Node.js, Express 5 
 Database , MongoDB, Mongoose 
 Authentication , Passport.js (local strategy) 
 Services , Cloudinary, Mapbox 

## Getting Started

### Prerequisites

- Node.js 24
- A MongoDB database (MongoDB Atlas or local)
- A Cloudinary account
- A Mapbox access token

### Installation

```bash
git clone https://github.com/dhamaansh76-code/Wanderlust.git
cd Wanderlust
npm install
```

Create a `.env` file in the project root:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_token
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

**Start the server:**

Open http:https://wanderlust-lalw.onrender.com in your browser.



## Project Structure

```
├── app.js            # Entry point
├── cloudconfig.js    # Cloudinary setup
├── schema.js         # Joi validation schemas
├── controller/       # Route logic
├── models/           # Mongoose models and seed data
├── Routes/           # Express routes and middleware
├── views/            # EJS templates
├── public/           # CSS and client-side JavaScript
└── utils/            # Error handling helpers
```

## Author

**Ansh Dhama**
[GitHub](https://github.com/dhamaansh76-code) · [LinkedIn](https://linkedin.com/in/ansh-dhama-3ab030334)
