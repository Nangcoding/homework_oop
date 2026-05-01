import express from "express";
import userRoutes from "./routes/userRoutes";

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// routes
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});