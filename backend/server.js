import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    analyzeFarmerMarkets,
    getCropCategories,
    getCropProfiles,
    getLocationsData,
    getLocationsList,
    getMandis,
    getMeta
} from "./services/profitEngine.js";
import { generateAdvisorReply } from "./services/advisorService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.join(__dirname, "..");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Safe static frontend delivery (explicit files only — never exposes backend/.env)
app.get("/", (req, res) => {
    res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});
app.get("/style.css", (req, res) => {
    res.sendFile(path.join(FRONTEND_DIR, "style.css"));
});
app.get("/script.js", (req, res) => {
    res.sendFile(path.join(FRONTEND_DIR, "script.js"));
});
app.use(
    "/images",
    express.static(path.join(FRONTEND_DIR, "images"), {
        dotfiles: "ignore",
        index: false,
        maxAge: "7d"
    })
);

// Health & metadata
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        service: "AgriGuide AI Mandi Advisor Backend",
        geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
        model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
        dataMeta: getMeta()
    });
});

// Complete pan-India State -> District -> Mandal hierarchy
app.get("/api/locations", (req, res) => {
    res.json(getLocationsData());
});

// Dataset endpoints
app.get("/api/mandis", (req, res) => {
    const crop = req.query.crop ? String(req.query.crop).trim() : null;
    res.json({
        meta: getMeta(),
        mandis: getMandis(crop),
        locations: getLocationsList(),
        categories: getCropCategories(),
        crops: getCropProfiles()
    });
});

app.get("/api/prices", (req, res) => {
    const crop = req.query.crop ? String(req.query.crop).trim() : null;
    const mandis = getMandis(crop).map((m) => ({
        id: m.id,
        name: m.name,
        nameTe: m.nameTe,
        city: m.city,
        state: m.state,
        prices: m.prices
    }));
    res.json({
        meta: getMeta(),
        crop: crop || "all",
        prices: mandis
    });
});

// Deterministic market comparison & cost breakdown (single source of truth)
app.post("/api/compare", (req, res) => {
    try {
        const farmerDetails = req.body.farmerDetails || req.body;
        const analysis = analyzeFarmerMarkets(farmerDetails);
        res.json(analysis);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Initial AI recommendation (backward-compatible with original frontend payload)
app.post("/api/recommendation", async (req, res) => {
    try {
        const { farmerDetails, language = "en" } = req.body || {};
        if (!farmerDetails) {
            return res.status(400).json({
                error: "Farmer details are required."
            });
        }

        // Always recompute on server so numbers are exact and tamper-free
        const analysis = analyzeFarmerMarkets(farmerDetails);
        const advisor = await generateAdvisorReply({
            analysis,
            preferredLanguage: language,
            mode: "recommendation"
        });

        res.json({
            recommendation: advisor.reply,
            language: advisor.language,
            aiSource: advisor.aiSource,
            model: advisor.model,
            warning: advisor.warning || null,
            dataSource: analysis.meta.source,
            analysis
        });
    } catch (error) {
        console.error("RECOMMENDATION ERROR:", error);
        res.status(400).json({
            error: error.message || "Failed to generate recommendation."
        });
    }
});

// Multi-turn bilingual AI Mandi Advisor chat endpoint
app.post("/api/advisor/chat", async (req, res) => {
    try {
        const { message, language = "auto", farmerDetails, history = [] } = req.body || {};

        if (!farmerDetails) {
            return res.status(400).json({
                error: "Please enter your crop details first so the advisor can use real project data."
            });
        }

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a question for the Mandi Advisor."
            });
        }

        const analysis = analyzeFarmerMarkets(farmerDetails);
        const advisor = await generateAdvisorReply({
            analysis,
            message: message.trim().slice(0, 1000),
            preferredLanguage: language,
            history,
            mode: "chat"
        });

        res.json({
            reply: advisor.reply,
            language: advisor.language,
            aiSource: advisor.aiSource,
            model: advisor.model,
            warning: advisor.warning || null,
            dataSource: analysis.meta.source,
            highlights: analysis.highlights,
            timingAdvice: analysis.timingAdvice,
            lastUpdated: analysis.meta.lastUpdated
        });
    } catch (error) {
        console.error("ADVISOR CHAT ERROR:", error);
        res.status(400).json({
            error: error.message || "Unable to process advisor chat request."
        });
    }
});

app.listen(PORT, () => {
    console.log(`AgriGuide running at http://localhost:${PORT}`);
});
