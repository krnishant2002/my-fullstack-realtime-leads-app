// require('dotenv').config();
// const express = require('express');
// const http = require('http');
// const cors = require('cors');
// const helmet = require('helmet');
// const morgan = require('morgan');
// const mongoose = require('mongoose');
// const { Server } = require('socket.io');
// const rateLimit = require('express-rate-limit');
// const leadRoutes = require('./routes/leads');
// const authRoutes=require('./routes/authRoutes')
// // const metaWebhook = require("./routes/metaWebhook");




// // ✅ Socket.io setup
// const io = new Server(server, {
//   cors: {
//     origin: process.env.CORS_ORIGIN,
//     methods: ["GET", "POST"],
//   },
// });

// // ✅ Middlewares
// app.use(express.json());
// app.use(helmet());
// app.use(morgan("dev"));
// app.use(cors({ origin: process.env.CORS_ORIGIN }));
// // app.use("/webhook", metaWebhook);

// // ✅ Rate limit
// const limiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
// app.use("/api/leads", limiter);

// // ✅ Attach io to req
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });

// app.use("/api/auth",authRoutes)


// // ✅ Routes
// app.use("/api/leads", leadRoutes);

// // ✅ Socket events
// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.id);
//   socket.on("disconnect", () => console.log("Socket disconnected:", socket.id));
// });

// // ✅ MongoDB connect
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected");
//     server.listen(process.env.PORT, () =>
//       console.log(`🚀 Server running on port ${process.env.PORT}`)
//     );
//   })
//   .catch((err) => console.error("❌ MongoDB Error:", err));



// require('dotenv').config();
// const express = require('express');
// const http = require('http');
// const cors = require('cors');
// const helmet = require('helmet');
// const morgan = require('morgan');
// const mongoose = require('mongoose');
// const { Server } = require('socket.io');
// const rateLimit = require('express-rate-limit');
// const leadRoutes = require('./routes/leads');
// const authRoutes = require('./routes/authRoutes');
// // const metaWebhook = require("./routes/metaWebhook");

// const app = express();

// // ✅ Create HTTP server FIRST
// const server = http.createServer(app);

// // ✅ Socket.io setup (after server is defined)
// const io = new Server(server, {
//   cors: {
//     origin: process.env.CORS_ORIGIN,
//     methods: ["GET", "POST"],
//   },
// });



// // ✅ Middlewares
// app.use(express.json());
// app.use(helmet());
// app.use(morgan("dev"));
// app.use(cors({ origin: process.env.CORS_ORIGIN }));
// // app.use("/webhook", metaWebhook);

// // ✅ Rate limit
// const limiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
// app.use("/api/leads", limiter);

// // ✅ Attach io to req
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });


// app.use((req, res, next) => {
//   res.setHeader('ngrok-skip-browser-warning', 'true');
//   next();
// });


// app.use("/api/auth", authRoutes);

// // ✅ Routes
// app.use("/api/leads", leadRoutes);

// // ✅ Socket events
// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.id);
//   socket.on("disconnect", () => console.log("Socket disconnected:", socket.id));
// });

// // ✅ MongoDB connect
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected");
//     server.listen(process.env.PORT, () =>
//       console.log(`🚀 Server running on port ${process.env.PORT}`)
//     );
//   })
//   .catch((err) => console.error("❌ MongoDB Error:", err));



require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const rateLimit = require('express-rate-limit');
// const { router: leadRoutes, startLeadPolling } = require('./routes/leads');
const authRoutes = require('./routes/authRoutes');

const { router: leadRoutes, startLeadPolling } = require("./routes/leads");


const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN,
    methods: ["GET", "POST"],
  },
});

// ✅ Middlewares
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
app.use(cors({ origin: process.env.CORS_ORIGIN }));

// ✅ Rate limit
const limiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
app.use("/api/leads", limiter);

// ✅ Attach io to req
app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

// ✅ Socket events
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
  socket.on("disconnect", () => console.log("Socket disconnected:", socket.id));
});

// ✅ MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    // ✅ Start server
    server.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );

    // ✅ Start auto lead polling (every 2s)
    startLeadPolling(io);
  })
  .catch((err) => console.error("❌ MongoDB Error:", err));
