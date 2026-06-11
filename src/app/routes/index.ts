import type { Request, Response, NextFunction } from "express";
import { Router } from "express";
import mongoose from "mongoose";
import taskModel from "../models/taskModel.js";
import { registerUser, loginUser, changePassword } from "../controllers/userController";



const router = Router();

router.get("/login", (req: Request,res: Response)=>{
    res.render("login")
});

router.get("/signup", (req: Request,res: Response)=>{
    res.render("signup")
});

router.get("/list", async (req: Request,res: Response)=>{
    const result = await taskModel.find();
    res.render("list", {result});
});


router.get("/add", (req: Request,res: Response)=>{
    res.render("add-task")
});

router.post("/add", async (req: Request,res: Response)=>{
    const result = await taskModel.create({
        title : req.body.title,
        description : req.body.description
    });
    if (result){
        res.redirect("/list")
    }      
    else{
        res.send("Error Adding the Task")
    }
});

router.get("/delete/:id", async (req: Request,res: Response)=>{
    const result = await taskModel.findByIdAndDelete(req.params.id);
    if (result){
        res.redirect("/list")
    }      
    else{
        res.send("Error Deleting the Task")
    }
});

router.get("/update/:id", async (req: Request,res: Response)=>{
    const result = await taskModel.findById(req.params.id);
    res.render("update", {result});
});

router.post("/update/:id", async (req: Request,res: Response)=>{
    const result = await taskModel.findByIdAndUpdate(req.params.id, {
        title : req.body.title,
        description : req.body.description
    });
    if (result){
        res.redirect("/list")
    }      
    else{
        res.send("Error Updating the Task")
    }
});

router.post("/delete-multiple-tasks", async (req: Request,res: Response)=>{
    let selectedTask;
    if(Array.isArray(req.body.selectedTask)){
        selectedTask = req.body.selectedTask;
    }
    else {
        selectedTask = [req.body.selectedTask];
    }
    const result = await taskModel.deleteMany({_id : {$in : selectedTask}});
    if (result){
        res.redirect("/list")
    }      
    else{
        res.send("Error Deleting the Tasks")
    }
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/changePassword", changePassword);

export default router;