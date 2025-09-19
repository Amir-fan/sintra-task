import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { generateSocialMediaPosts } from "./generate";
import { Product } from "./types";
import { env } from "./env";
import { httpLogger } from "./logger";
import { AppError, errorHandler } from "./errors";
import { GenerateRequestSchema } from "./validation";

const app = express();
const PORT = env.PORT;

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN || /localhost:\d+$/,
    credentials: true,
  })
);
app.use(httpLogger);
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.get("/", (req: Request, res: Response) => {
  res.json({ hello: "world", timestamp: new Date().toISOString() });
});

// Generate social media posts
app.post(
  "/api/generate",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = GenerateRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError("Invalid request body", 400, "VALIDATION_ERROR");
      }

      const product: Product = parsed.data.product;
      const posts = await generateSocialMediaPosts(product);

      res.json({
        posts,
        generated_at: new Date().toISOString(),
        count: posts.length,
      });
    } catch (err) {
      next(err);
    }
  }
);

app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export { app };
