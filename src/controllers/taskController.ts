import { Request, Response } from "express";
import { Task } from "../models/taskModel";

let tasks: Task[]= [];
let idCOunter = 1;

export const getAllTasks = (req: Request, res: Response) : void => {
    res.json(tasks);
};


export const createTask = (req: Request, res: Response): void => {
    const {title} = req.body;
    const newTask: Task = {
        id: idCOunter++, 
        title, 
        done: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask)
};

export const updateTask = (req: Request, res: Response): void => {
    const id =  Number(req.params.id);
    const {title, done} = req.body;
 
    const taskToUpdate = tasks.find(taskItem => Number(taskItem.id) === id);

    if(!taskToUpdate){
        res.status(404).json({message:"task not found"});
        return
    }

    if(typeof title === "string") taskToUpdate.title = title;
    if(typeof done === "boolean") taskToUpdate.done = done;

    res.json(taskToUpdate);
};


export const deleteTask = (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    const taskToDelete = tasks.find(taskItem => taskItem.id === id);

    if(!taskToDelete){
        res.status(404).json({message: "Task not found"});
        return;
    }

    tasks = tasks.filter(taskItem => taskItem.id === id);

    res.json({message: "Task deleted"});
}