const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;

// Sample nested data for University A
const univA = {
  id: "univ-a",
  name: "Stellar Institute",
  overview: "Industry-focused programs in tech & design.",
  courses: [
    { id: "btech-cs", name: "B.Tech Computer Science", duration: "4 years" },
    { id: "mtech-ds", name: "M.Tech Data Science", duration: "2 years" },
    { id: "bdes-prod", name: "B.Des Product", duration: "4 years" },
  ],
  coursesDetail: {
    "btech-cs": { minFee: 220000, maxFee: 400000 },
    "mtech-ds": { minFee: 150000, maxFee: 280000 },
    "bdes-prod": { minFee: 120000, maxFee: 240000 },
  },
  placements: {
    avgPackage: 6.2,
    topCompanies: ["TechCorp", "FinServe", "DesignLab"],
  },
};

// University B
const univB = {
  id: "univ-b",
  name: "Nova University",
  overview: "Design + tech with startup partnerships.",
  courses: [
    { id: "ba-design", name: "BA Design" },
    { id: "btech-cs", name: "B.Tech CS" },
    { id: "mba-design", name: "MBA Design & Innovation" },
  ],
  coursesDetail: {
    "ba-design": { minFee: 60000, maxFee: 180000 },
    "btech-cs": { minFee: 180000, maxFee: 360000 },
    "mba-design": { minFee: 200000, maxFee: 450000 },
  },
  placements: {
    avgPackage: 5.8,
    topCompanies: ["CreativeLabs", "StartUpX", "DesignWorks"],
  },
};

// helper to create fees array
function feesFromDetails(details) {
  return Object.entries(details).map(([id, val]) => ({
    id,
    name: val.name || id,
    minFee: val.minFee,
    maxFee: val.maxFee,
  }));
}

// ENDPOINTS
app.get("/api/univ-a/info", (req, res) => {
  res.json({
    id: univA.id,
    name: univA.name,
    overview: univA.overview,
    courses: univA.courses,
    placements: univA.placements,
  });
});

app.get("/api/univ-a/fees", (req, res) => {
  const courses = univA.courses.map((c) => ({
    name: c.name,
    minFee: univA.coursesDetail[c.id].minFee,
    maxFee: univA.coursesDetail[c.id].maxFee,
  }));
  res.json({ university: univA.name, courses });
});

app.get("/api/univ-b/info", (req, res) =>
  res.json({
    id: univB.id,
    name: univB.name,
    overview: univB.overview,
    courses: univB.courses,
    placements: univB.placements,
  })
);

app.get("/api/univ-b/fees", (req, res) => {
  const courses = univB.courses.map((c) => ({
    name: c.name,
    minFee: univB.coursesDetail[c.id].minFee,
    maxFee: univB.coursesDetail[c.id].maxFee,
  }));
  res.json({ university: univB.name, courses });
});

// small health check
app.get("/", (req, res) => res.send({ ok: true, message: "Uni API running" }));

app.listen(port, () => console.log("API listening on", port));
