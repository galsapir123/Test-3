import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// Promisify db.query
const query = (sql: string, params?: any[]): Promise<any> => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

// Get all development teams
router.get("/", async (req: Request, res: Response) => {
    try {
        const results = await query("SELECT * FROM development_teams");
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

export default router;