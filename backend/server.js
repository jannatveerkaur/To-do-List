const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const { tasks } = require("./data");

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/tasks", (req, res) => {

    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {

    const task = tasks.find(
        t => t.id === Number(req.params.id)
    );

    if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
    }

    task.completed = !task.completed;

    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {

    const index = tasks.findIndex(
        t => t.id === Number(req.params.id)
    );

    if(index === -1){
        return res.status(404).json({
            message:"Task not found"
        });
    }

    tasks.splice(index,1);

    res.json({
        message:"Task deleted"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});