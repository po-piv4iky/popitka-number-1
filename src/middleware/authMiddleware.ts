import { AuthRequest } from "@/types/authRequest";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken'

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1]
    if(!token) return res.status(401).json( {message: 'There is no token'} )
        if(!process.env.JWT_SECRET){
            throw new Error('JWT_SECRET is not defined in .env')
        }
    try{
       const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload
       req.user = decoded
    } catch (err) { return res.status(403).json( {message: 'Invalid token'} ) }  
}

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    if(req.user?.role !== 'admin') return res.status(403).json({ message: "Access denied" })
        next()
}