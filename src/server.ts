import express, { Application } from 'express';
import authRoutes from './routes/auth/auth.routes';
import dotenv from 'dotenv'

const app: Application = express();
const PORT = process.env.PORT ||  5000;
dotenv.config()

async function main(){
    app.use(express.json())
    app.use('/auth', authRoutes)

    app.listen(PORT, () => {
        console.log(`${PORT} Server running`)
    })  
}

main()


