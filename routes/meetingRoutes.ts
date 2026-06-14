import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// Get all meetings for a specific team
router.get("/team/:teamId", (req: Request, res: Response) => {
    const teamId = parseInt(req.params.teamId as string);
    if (isNaN(teamId) || teamId <= 0) {
        return res.status(400).json({ message: "Invalid team ID" });
    }

    db.query(
        "SELECT * FROM meetings WHERE team_id = ?",
        [teamId],
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json(results);
        }
    );
});

// Get one meeting by meeting ID
router.get("/:meetingId", (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    db.query(
        "SELECT * FROM meetings WHERE meeting_id = ?",
        [meetingId],
        (err, results: any) => {
            if (err) return res.status(500).json(err);

            if (results.length === 0) {
                return res.status(404).json({ message: "Meeting not found" });
            }

            res.json(results[0]);
        }
    );
});

// Add a meeting
router.post("/", (req: Request, res: Response) => {
    const {
        team_id,
        start_datetime,
        end_datetime,
        description,
        room_name
    } = req.body;

    if (!team_id || !start_datetime || !end_datetime || !description || !room_name) {
        return res.status(400).json({ message: "All fields are required" });
    }

    db.query(
        `INSERT INTO meetings
        (team_id, start_datetime, end_datetime, description, room_name)
        VALUES (?, ?, ?, ?, ?)`,
        [team_id, start_datetime, end_datetime, description, room_name],
        (err, result: any) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: "Meeting added",
                meeting_id: result.insertId
            });
        }
    );
});

// Update a meeting
router.put("/:meetingId", (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    const {
        team_id,
        start_datetime,
        end_datetime,
        description,
        room_name
    } = req.body;

    if (!team_id || !start_datetime || !end_datetime || !description || !room_name) {
        return res.status(400).json({ message: "All fields are required" });
    }

    db.query(
        `UPDATE meetings
        SET team_id=?,
            start_datetime=?,
            end_datetime=?,
            description=?,
            room_name=?
        WHERE meeting_id=?`,
        [team_id, start_datetime, end_datetime, description, room_name, meetingId],
        (err, result: any) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Meeting not found" });
            }

            res.json({ message: "Meeting updated" });
        }
    );
});

// Delete a meeting
router.delete("/:meetingId", (req: Request, res: Response) => {
    const meetingId = parseInt(req.params.meetingId as string);
    if (isNaN(meetingId) || meetingId <= 0) {
        return res.status(400).json({ message: "Invalid meeting ID" });
    }

    db.query(
        "DELETE FROM meetings WHERE meeting_id = ?",
        [meetingId],
        (err, result: any) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Meeting not found" });
            }

            res.json({ message: "Meeting deleted" });
        }
    );
});

export default router;
