import { Request, Response } from "express";
import User from "../../models/userModel";
import jwt from "jsonwebtoken";

interface JwtPayload {
  username: string;
  userId: string;
}

export const checkAuthStatus = async (req: Request, res: Response) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      res.status(401).json({ authenticated: false });
      return;
    }

    if (process.env.JWT_SECRET) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;

      const user = await User.findOne({ username: decoded.username }).select(
        "-password"
      );

      if (!user) {
        res.status(401).json({ authenticated: false });
        return;
      }

      res.status(200).json({ authenticated: true, user: user.username });
    } else {
      res.status(401).json({ authenticated: false });
      return;
    }
  } catch (error) {
    console.error(error);
    res.status(401).json({ authenticated: false });
  }
};

