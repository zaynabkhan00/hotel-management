const express = require("express");

//Admin Routes//
const userRoute = require("./Routes/Admin/userRoute");
const roomRoute = require('./Routes/Admin/roomRoute');
const invoiceRoute = require('./Routes/Admin/invoiceRoute');
const taskRoute = require('./Routes/Admin/taskRoute');
const reservationRoute = require('./Routes/Admin/reservationRoute');
const analyticsRoute = require('./Routes/Admin/analyticsRoute');
const securityRoute = require('./Routes/Admin/securityRoute');
const systemSettingsRoute = require('./Routes/Admin/systemSettingsRoute');
const notificationRoute = require('./Routes/Admin/notificationRoute');
const auditLogger = require('./Middleware/auditLogger');

//Guest Routes//
const feedbackRoute = require('./Routes/Guest/feedbackRoute');
const cleanRoute = require('./Routes/Guest/roomstatusRoute');
const messageRoute = require('./Routes/Guest/messageRoute');
const serviceRoute = require('./Routes/Guest/serviceRoute');

const connectDB = require('./Connection/connect');
const cors = require("cors");
const path = require("path");
const port = 3000
const app = express();
app.use(cors());
app.use(express.json());
app.use(auditLogger);

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

connectDB();
app.use("/users", userRoute);
app.use("/rooms", roomRoute);
app.use('/invoices', invoiceRoute);
app.use('/tasks', taskRoute);
app.use('/reservations', reservationRoute);
app.use('/analytics', analyticsRoute);
app.use('/security', securityRoute);
app.use('/settings', systemSettingsRoute);
app.use('/notifications', notificationRoute);


app.use('/guestfeedback', feedbackRoute);
app.use('/roomstatus', cleanRoute);
app.use('/messages', messageRoute);
app.use('/guestfeedback', feedbackRoute);
app.use('/roomstatus', cleanRoute);
app.use('/messages', messageRoute);
app.use('/services-dynamic', serviceRoute);

// Staff Routes
const attendanceRoute = require('./Routes/Staff/attendanceRoute');
app.use('/attendance', attendanceRoute);

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Frontend URL
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

// Make io accessible globally in routers
app.set('io', io);

io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);
    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

server.listen(port, () => console.log(`server is running on http://localhost:${port}`));