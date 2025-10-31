require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
const tableroutes = require('./routes/tableroutes');
const menuroutes = require('./routes/menuroutes');
const orderRoutes = require('./routes/orderroutes');

// App Setup
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// Configure CORS: allow setting ALLOWED_ORIGINS env var as a comma-separated list.
// If ALLOWED_ORIGINS is not set, fall back to permissive CORS for local development.
const allowedOriginsEnv = process.env.ALLOWED_ORIGINS || "";
const allowedOrigins = allowedOriginsEnv.split(',').map(s => s.trim()).filter(Boolean);
if (allowedOrigins.length > 0) {
  app.use(
    cors({
      origin: function (origin, callback) {
        // allow requests with no origin (like curl, mobile apps, server-to-server)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) === -1) {
          return callback(new Error('The CORS policy for this site does not allow access from the specified Origin.'), false);
        }
        return callback(null, true);
      },
      credentials: true,
    })
  );
} else {
  // permissive for local development
  app.use(cors());
}

app.use(express.json());

// Routes
app.use('/api/tables', tableroutes);
app.use('/api/menus', menuroutes);
app.use('/api/orders', orderRoutes);

// Root test route
app.get('/', (req, res) => {
  res.send('✅ Restro_Backend is Running');
});

// DB Connection with retry and optional fallback
async function connectWithRetry(retries = 3, delayMs = 2000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // The MongoDB Node driver (v4+) ignores useNewUrlParser/useUnifiedTopology options
      await mongoose.connect(process.env.MONGO_URI);
      console.log('✅ MongoDB Connected');
      return true;
    } catch (err) {
      console.error(`❌ MongoDB Connection attempt ${attempt} failed:`, err.message || err);
      if (attempt < retries) {
        console.log(`Retrying in ${delayMs}ms...`);
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
  return false;
}

(async () => {
  const connected = await connectWithRetry(3, 2000);
  if (!connected) {
    console.error('❌ Unable to connect to MongoDB after retries. Starting server without DB connection for local testing.');
  }

  app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    if (!connected) console.log('⚠️  Note: MongoDB is not connected — DB routes will fail until connection is restored.');
  });
})();
