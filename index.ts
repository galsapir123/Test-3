import express, { Request, Response } from 'express';
import bodyParser from "body-parser"
import teamRoutes from "./routes/teamRoutes";
import meetingRoutes from "./routes/meetingRoutes";

const app = express();
app.use(bodyParser.json());
const port = 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World with Express and TypeScript!');
});

app.use("/teams", teamRoutes);
app.use("/meetings", meetingRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});