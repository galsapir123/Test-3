import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// Get all development teams
router.get("/", (req: Request, res: Response) => {
    db.query(
        "SELECT * FROM development_teams",
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json(results);
        }
    );
});

export default router;
