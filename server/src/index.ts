import express from "express";
import helmet from "helmet";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(import.meta.dirname, "..", "public");

app.set("trust proxy", true);
app.use(helmet());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello from server!" });
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(
  "/assets",
  express.static(path.join(publicDir, "assets"), {
    immutable: true,
    maxAge: "1y",
  }),
);
app.use(express.static(publicDir));
app.use((_req, res) => {
  res.status(404).send("Not found");
});

const server = app.listen(port, () => console.log(`Listening on ${port}`));

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    server.closeIdleConnections();
  });
}
