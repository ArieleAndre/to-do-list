import express from 'express';
import type { Request, Response } from 'express';
import taskRoutes from './routes/taskRoutes';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
console.log("Servidor iniciando...");

app.use("/tasks", taskRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World from Express + TypeScript!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});