import { Router } from "express";
import { PrismaClient } from "@prisma/client";


const router = Router();
const prisma = new PrismaClient();

// GET all todos
router.get("/", async (req, res) => {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(todos);
});

// POST create a todo
router.post("/", async (req, res) => {
  const  {task}  = req.body;

  if (!task) {
    res.status(400).json({ error: "Task is required" });
    return;
  }

  const newTodo = await prisma.todo.create({
    data: {
      task,
    },
  });

  res.status(201).json(newTodo);
});

// PATCH toggle completed
router.patch("/:id", async (req, res) => {
  const { id } = req.params;

  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  const updated = await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  });

  res.json(updated);
});

// DELETE a todo
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  await prisma.todo.delete({
    where: { id },
  });

  res.json({ message: "Todo deleted" });
});

export default router;
