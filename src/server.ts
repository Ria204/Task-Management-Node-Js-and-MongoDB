import { Server } from "http";
import mongoose from "mongoose";
import config from "./app/config/index.js";
import app from "./app.js";

let server : Server;

async function main() {
  try {
    await mongoose.connect(config.db_url as string);
    console.log("Connect to the Database");

    server = app.listen(config.port, () => {
      console.log(`App is listening on ${config.port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

main();

process.on("unhandledRejection", ()=>{
    if(server){
        server.close(()=>{
            process.exit(1);
        });
    }
    else{
        process.exit(1)
    }
});

process.on("uncaughtException", ()=>{
    process.exit(1);
})
