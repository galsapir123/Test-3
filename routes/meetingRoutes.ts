import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// Promisify db.query
const query = (sql: string, params: any[]): Promise<any> => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

// Get all meetings for a specific team
router.get("/team/:teamId", async (req: Request, res: Response) => {
    const teamId = parseInt(req.params.teamId as string);
    if (isNaN(teamId) || teamId <= 0) {
        return res.status(400).json({ message: "Invalid team ID" });
    }

    try {
        const results = await query(
            "SELECT * FROM meetings WHERE team_id = ?",
            [teamId]
        );
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

// Get one meeting by meeting ID
router.get("/:meetingId", async (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    try {
        const results = await query(
            "SELECT * FROM meetings WHERE meeting_id = ?",
            [meetingId]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "Meeting not found" });
        }

        res.json(results[0]);
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

// Add a meeting
router.post("/", async (req: Request, res: Response) => {
    const { team_id, start_datetime, end_datetime, description, room_name } = req.body;

    if (!team_id || !start_datetime || !end_datetime || !description || !room_name) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const result = await query(
            `INSERT INTO meetings (team_id, start_datetime, end_datetime, description, room_name)
             VALUES (?, ?, ?, ?, ?)`,
            [team_id, start_datetime, end_datetime, description, room_name]
        );

        res.status(201).json({
            message: "Meeting added",
            meeting_id: result.insertId
        });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

// Update a meeting
router.put("/:meetingId", async (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    const { team_id, start_datetime, end_datetime, description, room_name } = req.body;

    if (!team_id || !start_datetime || !end_datetime || !description || !room_name) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const result = await query(
            `UPDATE meetings
             SET team_id=?, start_datetime=?, end_datetime=?, description=?, room_name=?
             WHERE meeting_id=?`,
            [team_id, start_datetime, end_datetime, description, room_name, meetingId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Meeting not found" });
        }

        res.json({ message: "Meeting updated" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

// Delete a meeting
router.delete("/:meetingId", async (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    try {
        const result = await query(
            "DELETE FROM meetings WHERE meeting_id = ?",
            [meetingId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Meeting not found" });
        }

        res.json({ message: "Meeting deleted" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err });
    }
});

export default router;