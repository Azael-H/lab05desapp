const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

// Middlewares base
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Rutas
const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");

app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.send("¡Bienvenido a la API RESTful!");
});

// Middleware de errores (AL FINAL)
const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

// Puerto
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});