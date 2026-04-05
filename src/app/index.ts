import express from 'express'
import type { Express } from 'express'
import authRoute from "./auth/auth.routes"

export function createApplication() : Express{
    const app = express()
     app.use(express.json()); 


    // Middlewares

    


    // Routes
    app.get("/" , (req , res) => {
        return res.json({message : "Welcome to code Auth."})
    })

    app.use("/api/auth" , authRoute)


    return app
}