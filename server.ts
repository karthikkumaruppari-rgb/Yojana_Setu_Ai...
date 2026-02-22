import express from "express";
import { createServer as createViteServer } from "vite";
import db from "./src/db.ts";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/schemes", (req, res) => {
    try {
      const schemes = db.prepare("SELECT * FROM schemes").all();
      res.json(schemes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch schemes" });
    }
  });

  app.post("/api/check-eligibility", (req, res) => {
    const profile = req.body;
    
    try {
      const schemes = db.prepare("SELECT * FROM schemes").all() as any[];
      
      const results = schemes.map(scheme => {
        let score = 100;
        const reasons: string[] = [];
        const missing: string[] = [];

        // Age check
        if (profile.age !== null) {
          if (profile.age < scheme.min_age || profile.age > scheme.max_age) {
            score -= 30;
            missing.push(`Age must be between ${scheme.min_age} and ${scheme.max_age}`);
          } else {
            reasons.push(`Age ${profile.age} is within range (${scheme.min_age}-${scheme.max_age})`);
          }
        }

        // Income check
        if (profile.income !== null) {
          if (profile.income > scheme.max_income) {
            score -= 40;
            missing.push(`Income must be below ₹${scheme.max_income}`);
          } else {
            reasons.push(`Income ₹${profile.income} is below limit ₹${scheme.max_income}`);
          }
        }

        // Gender check
        if (profile.gender !== null && scheme.gender !== 'All') {
          if (profile.gender.toLowerCase() !== scheme.gender.toLowerCase()) {
            score -= 50;
            missing.push(`Scheme is for ${scheme.gender} only`);
          } else {
            reasons.push(`Gender matches (${scheme.gender})`);
          }
        }

        // State check
        if (profile.state !== null && scheme.state !== 'All') {
          if (!profile.state.toLowerCase().includes(scheme.state.toLowerCase())) {
            score -= 40;
            missing.push(`Scheme is specifically for ${scheme.state} residents`);
          } else {
            reasons.push(`State matches (${scheme.state})`);
          }
        }

        // Occupation check
        if (profile.occupation !== null && scheme.occupation !== 'All') {
          if (!profile.occupation.toLowerCase().includes(scheme.occupation.toLowerCase()) && 
              !scheme.occupation.toLowerCase().includes(profile.occupation.toLowerCase())) {
            score -= 20;
            missing.push(`Occupation might not match: ${scheme.occupation}`);
          } else {
            reasons.push(`Occupation matches (${scheme.occupation})`);
          }
        }

        // Caste check
        if (profile.caste !== null && scheme.caste !== 'All') {
          if (profile.caste.toLowerCase() !== scheme.caste.toLowerCase()) {
            score -= 30;
            missing.push(`Scheme is for ${scheme.caste} category`);
          } else {
            reasons.push(`Caste matches (${scheme.caste})`);
          }
        }

        let status = "Fully Eligible";
        if (score < 60) status = "Not Eligible";
        else if (score < 100) status = "Likely Eligible";

        return {
          ...scheme,
          score: Math.max(0, score),
          status,
          reasons,
          missing
        };
      });

      // Sort by score descending
      results.sort((a, b) => b.score - a.score);
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: "Eligibility check failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
