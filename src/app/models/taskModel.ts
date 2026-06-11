import { Schema , model } from "mongoose";

const taskSchema = new Schema({
    title : {
        type : String,
        required : true
    },
    description : {
         type : String,
        required : true
    }
    },
);

const taskModel = model("Task", taskSchema);

export default taskModel;

