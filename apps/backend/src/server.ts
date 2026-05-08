import cors from "cors";
import express, {
  type ErrorRequestHandler,
  type Request,
  type Response,
} from "express";
import { config } from "./config.js";
import { getDashboardData } from "./services/dashboard.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        config.corsOrigins.includes("*") ||
        config.corsOrigins.includes(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS origin not allowed: ${origin}`));
    },
  })
);

app.get("/", (_request: Request, response: Response) => {
  response.json({
    name: "Nortflank Monitoring Backend",
    endpoints: ["/health", "/api/dashboard"],
  });
});

app.get("/health", (_request: Request, response: Response) => {
  response.json({
    ok: true,
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/dashboard", async (_request: Request, response: Response, next) => {
  try {
    response.json(await getDashboardData());
  } catch (error) {
    next(error);
  }
});

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({
    error: "Failed to load dashboard data",
    message: error instanceof Error ? error.message : "Unknown error",
  });
};

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Backend API listening on http://localhost:${config.port}`);
});
