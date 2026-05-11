import express from "express";
import todoRotes from "./Routes/todoRoutes";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use("/todos",todoRotes);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running! 🚀" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});