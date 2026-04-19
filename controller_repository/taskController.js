import * as taskRepository from './taskRepository.js';

// add controller functions here and export them
const create = async (c) => {
    const todoId = Number(c.req.param("todoId"));
    if (!Number.isInteger(todoId)) {
        return c.json({ error: "Invalid todo id" }, 400);
    }

    const task = await c.req.json();

    if (!task.description) {
        return c.json({ error: "Missing required fields" }, 400);
    }

    const result = await taskRepository.create(todoId, task);
    return c.json(result, 201);
}

const readAll = async (c) => {
    const todoId = Number(c.req.param("todoId"));
    if (!Number.isInteger(todoId)) {
        return c.json({ error: "Invalid todo id" }, 400);
    }

    const result = await taskRepository.findAll(todoId);

    return c.json(result)

}

const readOne = async (c) => {
    const taskId = Number(c.req.param("taskId"));
    if (!Number.isInteger(taskId)) {
        return c.json({ error: "Invalid task id" }, 400);
    }

    const task = await taskRepository.findById(taskId);

    if (!task) {
        return c.json({ error: "Task not found" }, 404);
    }

    return c.json(task);

}

const update = async (c) => {
    const taskId = Number(c.req.param("taskId"));
    if (!Number.isInteger(taskId)) {
        return c.json({ error: "Invalid task id" }, 400);
    }

    const task = await c.req.json();

    if (!task.description || typeof task.is_done !== "boolean") {
        return c.json({ error: "Missing required fields" }, 400);
    }

    const updatedTask = await taskRepository.updateById(taskId, task);

    if (!updatedTask) {
        return c.json({ error: "Task not found" }, 404);
    }

    return c.json(updatedTask);
};

const deleteOne = async (c) => {
    const taskId = Number(c.req.param("taskId"));
    if (!Number.isInteger(taskId)) {
        return c.json({ error: "Invalid task id" }, 400);
    }

    const deletedTask = await taskRepository.deleteById(taskId)

    if (!deletedTask) {
        return c.json({ error: "Task not found" }, 404);
    }

    return c.json(deletedTask);
}

export { create, readOne, readAll, update, deleteOne }