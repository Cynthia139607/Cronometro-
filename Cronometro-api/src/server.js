const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let timers = [];
const ts = () => Date.now();

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/timers", (req, res) => res.json(timers));

app.post("/timers", (req, res) => {
  const id = String(ts()) + String(Math.random()).slice(2, 7);
  const t = {
    id,
    name: req.body?.name ?? `Temporizador ${timers.length + 1}`,
    designId: req.body?.designId ?? "classic",
    isRunning: false,
    baseElapsedMs: 0,
    startedAtMs: null,
    updatedAtMs: ts(),
  };
  timers.unshift(t);
  res.status(201).json(t);
});

app.patch("/timers/:id", (req, res) => {
  const i = timers.findIndex((t) => t.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: "not_found" });
  timers[i] = { ...timers[i], ...req.body, updatedAtMs: ts() };
  res.json(timers[i]);
});

app.delete("/timers/:id", (req, res) => {
  timers = timers.filter((t) => t.id !== req.params.id);
  res.json({ ok: true });
});

app.post("/timers/:id/start", (req, res) => {
  const t = timers.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: "not_found" });
  if (!t.isRunning) {
    t.isRunning = true;
    t.startedAtMs = ts();
    t.updatedAtMs = ts();
  }
  res.json(t);
});

app.post("/timers/:id/pause", (req, res) => {
  const t = timers.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: "not_found" });
  if (t.isRunning) {
    const runMs = ts() - (t.startedAtMs ?? ts());
    t.baseElapsedMs += runMs;
    t.isRunning = false;
    t.startedAtMs = null;
    t.updatedAtMs = ts();
  }
  res.json(t);
});

app.post("/timers/:id/reset", (req, res) => {
  const t = timers.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: "not_found" });
  t.isRunning = false;
  t.startedAtMs = null;
  t.baseElapsedMs = 0;
  t.updatedAtMs = ts();
  res.json(t);
});

app.listen(3001, () => console.log("Cronometro-api en http://localhost:3001"));
