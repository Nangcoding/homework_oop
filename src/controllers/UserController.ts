import { Request, Response } from "express";
import { User } from "../models/UserModel";

export class UserController {

  // CREATE
  static async create(req: Request, res: Response) {
    try {
      const { name, email } = req.body;

      const user = new User(name, email);
      const result = await User.create(user);

      res.status(201).json({
        message: "User created",
        data: result
      });

    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  }

  // GET ALL
  static async getAll(req: Request, res: Response) {
    try {
      const users = await User.getAll();
      res.json(users);

    } catch (error) {
      res.status(500).json({ error: "Error fetching users" });
    }
  }
}