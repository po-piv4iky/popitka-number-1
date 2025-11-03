import { Request, Response } from 'express';
import jwt from 'jsonwebtoken'
import { User, users } from '@/models/user.model';
import { comparePassword, passwordHash } from '@/utils/hash';

interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body as RegisterBody;
  const exists = users.find((u) => u.email === email);
  if (exists) return res.status(400).json( {message: 'There is a user with such an email'} );
  const hashed = await passwordHash(password);
  const newUser: User = { id: users.length + 1, name, email, password: hashed, role: 'user' };
  users.push(newUser);
  return res.status(200).json( {message: 'You have successfully registered'} );
};

export const login = async (req: Request, res: Response) => {
  const { email, password} = req.body as LoginBody
  const user = users.find(u => u.email === email)
  if(!user) return res.status(400).json( {message: 'the user was not found'} )
  const isMatch = await comparePassword(password, user.password)
  if(!isMatch) return res.status(400).json( {message: 'Password not found'} )
  const token =  jwt.sign( 
    {id: user.id, role: 'user'},
    process.env.JWT_SECRET as string, 
    {expiresIn: '1h'} )
  res.json( {token} )
};
