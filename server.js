import express, { response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();
app.use(express.json());
const tasks = [];

app.post("/tasks", async (request, response) => {
  await prisma.tasks.create({
    data: {
      title: request.body.title,
      done: request.body.done,
    },
  });
  response.status(201).json(request.body);
});

app.get("/tasks", async (request, response) => {
    let tasks = []
    if (request.query){
        tasks = await prisma.tasks.findMany({
        where: {
            title: request.query.title,
                done: request.query.done
            }
        })
    } else {
        tasks = await prisma.tasks.findMany()
        }
  response.status(200).json(tasks);
});

app.put("/tasks/:id", async (request, response) => {
  await prisma.tasks.update({
    where: {
      id: Number(request.params.id),
    },
    data: {
      title: request.body.title,
      done: request.body.done,
    },
  });
  response.status(200).json(request.body);
});

app.delete("/tasks/:id", async (request, response) => {
  await prisma.tasks.delete({
    where: {
      id: Number(request.params.id),
    },
  });
  response.status(204).json({ message: "Task deleted" });
});
app.listen(3000);
