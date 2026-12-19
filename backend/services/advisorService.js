import { GoogleGenAI } from "@google/genai";

const TELUGU_SCRIPT_REGEX = /[\u0C00-\u0C7F]/;
const TANGLISH_HINTS_REGEX =
    /\b(ekkada|labham|labam|dhara|dara|entha|roju|rojulu|ammali|ammithe|ammu|cheppu|cheppandi|manchi|kharchu|karchu|ravana|nilva|nashtam|epudu|eppudu|ela|aite|ayithe|valla|kuda|gurinchi|emiti|enti|unna|unnayi|chudu|chupinchu|ivvandi|naku|maaku|panta|panta|tomatolu|mirchi|ullipaya)\b/i;

function getGeminiClient() {
    if (!process.env.GEMINI_API_KEY) {
        return null;
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

export function detectLanguage(message = "", preferredLanguage = "auto") {
    if (preferredLanguage === "te") return "te";
    if (preferredLanguage === "en") return "en";

    const text = String(message || "");
    if (TELUGU_SCRIPT_REGEX.test(text) || TANGLISH_HINTS_REGEX.test(text)) {
        return "te";
    }
    return "en";
}

function buildCompactContext(analysis) {
    const { farmerDetails, locationInfo, cropProfile, todayResults, highlights, timingAdvice, meta } = analysis;

    const topMandis = todayResults.slice(0, 5);
    const includedIds = new Set(topMandis.map((m) => m.id));
    for (const extraId of [
        highlights.closestMandi?.id,
        highlights.highestPriceMandi?.id
    ]) {
        if (extraId && !includedIds.has(extraId)) {
            const match = todayResults.find((m) => m.id === extraId);
            if (match) {
                topMandis.push(match);
                includedIds.add(extraId);
            }
        }
    }

    return {
        dataSource: meta.source,
        disclaimer: meta.disclaimer,
        lastUpdated: meta.lastUpdated,
        farmer: {
            name: farmerDetails.farmer,
            crop: farmerDetails.crop,
            cropLabel: cropProfile.labelEn,
            cropTelugu: cropProfile.labelTe,
            cropCategory: cropProfile.category,
            quantityKg: farmerDetails.quantity,
            quality: farmerDetails.quality,
            qualityMultiplier: cropProfile.qualityMultiplier,
            state: locationInfo.state || farmerDetails.state || null,
            district: locationInfo.district || farmerDetails.district || null,
            mandal: locationInfo.mandal || farmerDetails.mandal || null,
            locationEntered: farmerDetails.location,
            matchedLocationHub: locationInfo.matchedHub,
            distanceEstimated: locationInfo.isDistanceEstimated,
            storageCapacityDays: farmerDetails.storage
        },
        cropProfile: {
            perishability: cropProfile.perishability,
            dailySpoilagePct: cropProfile.spoilageRatePerDayPct,
            maxSafeStorageDays: cropProfile.maxSafeStorageDays,
            storageType: cropProfile.storageType
        },
        sellTodayMandis: topMandis.map((m) => ({
            rank: m.rank,
            name: m.name,
            nameTe: m.nameTe,
            city: m.city,
            state: m.state,
            demandLevel: m.demandLevel,
            badges: m.badges,
            distanceKm: m.distanceKm,
            vehicleType: m.vehicleType,
            basePricePerKg: m.basePricePerKg,
            qualityAdjustedPricePerKg: m.pricePerKg,
            grossRevenue: m.grossRevenue,
            transportCost: m.transportCost,
            storageCost: m.storageCost,
            spoilagePct: m.spoilagePct,
            spoilageKg: m.spoilageKg,
            spoilageLoss: m.spoilageLoss,
            marketFeePercent: m.marketFeePercent,
            marketFees: m.marketFees,
            totalExpenses: m.totalExpenses,
            netProfit: m.netProfit,
            effectivePricePerKg: m.effectivePricePerKg,
            trendPctPerDay: m.trendPctPerDay
        })),
        highlights,
        timingAdvice
    };
}

function buildSystemInstruction(language) {
    const langRule =
        language === "te"
            ? "Respond in natural, clear, respectful Telugu (తెలుగు script). Use simple farmer-friendly Telugu terms (e.g., నికర లాభం, రవాణా ఖర్చు, నిల్వ ఖర్చు, పాడయ్యే నష్టం, మార్కెట్ రుసుము, మండి). Keep mandi proper names readable (e.g., బోయినపల్లి మార్కెట్ యార్డ్ / Bowenpally Market Yard) and ₹ numbers exact."
            : "Respond in simple, clear, practical English that a farmer can understand immediately. Keep ₹ numbers exact.";

    return `You are AgriGuide AI Mandi Advisor ("Sell Smart, Not Fast"), a helpful agricultural market advisor for farmers in Telangana and Andhra Pradesh.

LANGUAGE:
- ${langRule}

STRICT GROUNDING RULES:
1. Use ONLY the exact numbers provided in the PROJECT DATA JSON below (prices, distances, transport, storage, spoilage, market fees, net profits, and wait-day projections).
2. NEVER invent, guess, or alter any mandi price, distance, percentage, or profit figure.
3. If the farmer asks about a crop, mandi, or detail not present in the data, politely state that it is not available in the current dataset.
4. Always clearly note (briefly, without being repetitive) that these are simulated demonstration prices/costs — not live Agmarknet/eNAM prices.
5. If distances are flagged as estimated (distanceEstimated: true), mention that approximate distances were used because the village wasn't in our district hub list.
6. Format answers cleanly with short bullet points and clear bold labels (avoid long walls of text or markdown tables that break on small screens).
7. When recommending where and when to sell, explain the WHY: compare highest net profit vs. highest headline price vs. closest market, and explain how transport, storage, spoilage, and mandi fees affect final take-home profit.
8. Be practical and encouraging — mention simple next steps like confirming today's live mandi rate by phone/eNAM and checking grading/crate packing before transport.`;
}

function formatINR(num) {
    return "₹" + Number(num).toLocaleString("en-IN");
}

function buildDeterministicFallback(analysis, language, userMessage = "") {
    const { farmerDetails, highlights, timingAdvice, todayResults, locationInfo, cropProfile } = analysis;
    const best = todayResults[0];
    const runnerUp = todayResults[1];
    const highestPrice = highlights.highestPriceMandi;
    const closest = highlights.closestMandi;

    const noteEstEn = locationInfo.isDistanceEstimated
        ? " (Distances are approximate defaults since your exact village was not matched to a hub.)"
        : "";
    const noteEstTe = locationInfo.isDistanceEstimated
        ? " (మీ గ్రామం మా జాబితాలో లేకపోవడంతో సుమారు దూరాన్ని ఉపయోగించాము.)"
        : "";

    if (language === "te") {
        const lines = [
            `🌾 **${farmerDetails.farmer} గారికి ${cropProfile.labelTe} (${farmerDetails.quantity} KG, ${farmerDetails.quality} నాణ్యత) మార్కెట్ సలహా:**`,
            "",
            `• **అత్యధిక నికర లాభం (ఈ రోజు):** **${best.nameTe} (${best.name})** — సుమారు **${best.distanceKm} km** దూరం.`,
            `  ధర: **₹${best.pricePerKg}/kg** | మొత్తం ఆదాయం: **${formatINR(best.grossRevenue)}**`,
            `  ఖర్చులు: రవాణా **${formatINR(best.transportCost)}** + నిల్వ **${formatINR(best.storageCost)}** + పాడయ్యే నష్టం **${formatINR(best.spoilageLoss)}** (${best.spoilagePct}%) + మార్కెట్ రుసుము **${formatINR(best.marketFees)}** = **${formatINR(best.totalExpenses)}**`,
            `  నికర లాభం: **${formatINR(best.netProfit)}** (₹${best.effectivePricePerKg}/kg)`,
        ];

        if (runnerUp) {
            lines.push(
                "",
                `• **రెండవ ఉత్తమ మండి:** **${runnerUp.nameTe}** — నికర లాభం **${formatINR(runnerUp.netProfit)}** (అగ్ర మండి కంటే **${formatINR(best.netProfit - runnerUp.netProfit)}** తక్కువ).`
            );
        }

        if (highestPrice && highestPrice.id !== best.id) {
            lines.push(
                `• **గమనిక:** అత్యధిక ధర **${highestPrice.nameTe}** లో (₹${highestPrice.pricePerKg}/kg) ఉన్నప్పటికీ, దూరం (${highestPrice.distanceKm} km) మరియు రవాణా/పాడయ్యే ఖర్చుల వల్ల నికర లాభం **${formatINR(highestPrice.netProfit)}** మాత్రమే.`
            );
        } else if (closest && closest.id !== best.id) {
            lines.push(
                `• **సమీప మండి:** **${closest.nameTe}** (${closest.distanceKm} km) — నికర లాభం **${formatINR(closest.netProfit)}**.`
            );
        }

        lines.push("");
        if (timingAdvice.action === "WAIT") {
            lines.push(
                `• **ఎప్పుడు అమ్మాలి:** మీ **${farmerDetails.storage} రోజుల** నిల్వ సామర్థ్యంలో **${timingAdvice.recommendedWaitDays} రోజులు** ఆగి **${timingAdvice.recommendedMandiNameTe}** లో అమ్మితే సుమారు **${formatINR(timingAdvice.projectedNetProfit)}** నికర లాభం (ఈ రోజు కంటే **+${formatINR(timingAdvice.extraGainVsToday)}** అదనంగా) వచ్చే అవకాశం ఉంది.`
            );
        } else {
            lines.push(
                `• **ఎప్పుడు అమ్మాలి:** **ఈ రోజే అమ్మడం మంచిది.** అదనంగా నిల్వ ఉంచితే నిల్వ ఖర్చు మరియు పాడయ్యే నష్టం వల్ల లాభం పెరిగే అవకాశం తక్కువ.`
            );
        }

        if (userMessage) {
            lines.push("", `_(మీ ప్రశ్నకు పూర్తి AI సమాధానం తాత్కాలికంగా అందుబాటులో లేదు — పై లెక్కలు ప్రాజెక్ట్ డేటా ఆధారంగా ఇవ్వబడ్డాయి.)_`);
        }

        lines.push(
            "",
            `⚠️ **గమనిక:** ఇవి కేవలం డెమో కోసం రూపొందించిన అంచనా ధరలు (simulated data) మాత్రమే, లైవ్ మార్కెట్ ధరలు కావు.${noteEstTe}`
        );
        return lines.join("\n");
    }

    const lines = [
        `🌾 **Mandi Advice for ${farmerDetails.farmer} (${farmerDetails.quantity} KG ${farmerDetails.crop}, ${farmerDetails.quality} quality):**`,
        "",
        `• **Best Net Profit Today:** **${best.name}** (${best.city}, ${best.state}) — **${best.distanceKm} km** away (${best.vehicleType}).`,
        `  Price: **₹${best.pricePerKg}/kg** | Gross Revenue: **${formatINR(best.grossRevenue)}**`,
        `  Costs: Transport **${formatINR(best.transportCost)}** + Storage **${formatINR(best.storageCost)}** + Spoilage **${formatINR(best.spoilageLoss)}** (${best.spoilagePct}% / ${best.spoilageKg} kg) + Market Fees **${formatINR(best.marketFees)}** = **${formatINR(best.totalExpenses)}**`,
        `  **Net Profit: ${formatINR(best.netProfit)}** (effective ₹${best.effectivePricePerKg}/kg)`,
    ];

    if (runnerUp) {
        lines.push(
            "",
            `• **Runner-Up Market:** **${runnerUp.name}** — Net Profit **${formatINR(runnerUp.netProfit)}** (**${formatINR(best.netProfit - runnerUp.netProfit)}** less than the top choice).`
        );
    }

    if (highestPrice && highestPrice.id !== best.id) {
        lines.push(
            `• **Why Highest Price ≠ Highest Profit:** **${highestPrice.name}** offers the highest price (₹${highestPrice.pricePerKg}/kg), but being **${highestPrice.distanceKm} km** away lowers its net profit to **${formatINR(highestPrice.netProfit)}** after transport and transit spoilage.`
        );
    } else if (closest && closest.id !== best.id) {
        lines.push(
            `• **Closest Mandi:** **${closest.name}** (${closest.distanceKm} km) gives **${formatINR(closest.netProfit)}** net profit.`
        );
    }

    lines.push("");
    if (timingAdvice.action === "WAIT") {
        lines.push(
            `• **When to Sell:** Waiting **${timingAdvice.recommendedWaitDays} day(s)** (within your ${farmerDetails.storage}-day storage) and selling at **${timingAdvice.recommendedMandiName}** projects **${formatINR(timingAdvice.projectedNetProfit)}** net profit (**+${formatINR(timingAdvice.extraGainVsToday)}** more than selling today).`
        );
    } else {
        lines.push(
            `• **When to Sell:** **Sell today.** With current spoilage (${cropProfile.spoilageRatePerDayPct}%/day base for ${farmerDetails.crop}) and storage charges, waiting is not projected to beat selling now.`
        );
    }

    if (userMessage) {
        lines.push("", `_(Live Gemini reply is temporarily unavailable, so this summary was generated directly from your exact project calculations.)_`);
    }

    lines.push(
        "",
        `⚠️ **Note:** These are simulated demonstration prices and logistics costs, not live Agmarknet/eNAM rates.${noteEstEn}`
    );

    return lines.join("\n");
}

function sanitizeHistory(history) {
    if (!Array.isArray(history)) return [];
    return history
        .slice(-8)
        .filter((msg) => msg && typeof msg.text === "string" && msg.text.trim().length > 0)
        .map((msg) => ({
            role: msg.role === "assistant" || msg.role === "model" ? "model" : "user",
            text: msg.text.trim().slice(0, 1500)
        }));
}

export async function generateAdvisorReply({
    analysis,
    message = "",
    preferredLanguage = "auto",
    history = [],
    mode = "chat"
}) {
    const language = detectLanguage(message, preferredLanguage);
    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
    const ai = getGeminiClient();

    if (!ai) {
        return {
            reply: buildDeterministicFallback(analysis, language, message),
            language,
            aiSource: "fallback",
            model: null,
            warning: "GEMINI_API_KEY is not configured; returned deterministic calculation summary."
        };
    }

    const compactData = buildCompactContext(analysis);
    const safeHistory = sanitizeHistory(history);

    const taskPrompt =
        mode === "recommendation"
            ? language === "te"
                ? `ఈ రైతు పంట వివరాలకు పూర్తి మార్కెట్ సిఫార్సును ఇవ్వండి:
1. ఈ రోజు అత్యధిక నికర లాభం ఇచ్చే మండి (ఖచ్చితమైన ₹ ధర, ఆదాయం, రవాణా/నిల్వ/పాడయ్యే నష్టం/రుసుము మరియు నికర లాభంతో).
2. ఆ మండిని ఎందుకు ఎంచుకోవాలి (రెండవ ఉత్తమ మండి మరియు అత్యధిక ధర మండితో పోల్చండి).
3. ఎప్పుడు అమ్మాలి — ఈ రోజే అమ్మాలా లేదా నిల్వ చేయాలా (స్టోరేజీ సామర్థ్యం మరియు పాడయ్యే నష్టాన్ని ఆధారంగా).
4. అమ్మకానికి ముందు రైతు తీసుకోవలసిన జాగ్రత్తలు.`
                : `Give a clear initial selling recommendation for this farmer:
1. Best market today by net profit (with exact price, gross revenue, transport, storage, spoilage, market fees, and net profit).
2. Why it beats the runner-up (and compare against the highest headline-price mandi if different).
3. When to sell: sell today or wait (based on their storage capacity, price trend, storage cost, and spoilage).
4. Practical checklist before selling.`
            : message.trim();

    const conversationTranscript = safeHistory
        .map((m) => `${m.role === "user" ? "Farmer" : "Advisor"}: ${m.text}`)
        .join("\n");

    const userPrompt = [
        "PROJECT DATA JSON (single source of truth — do not invent figures outside this):",
        JSON.stringify(compactData, null, 2),
        conversationTranscript ? `\nRECENT CONVERSATION:\n${conversationTranscript}` : "",
        `\nCURRENT FARMER REQUEST:\n${taskPrompt}`
    ]
        .filter(Boolean)
        .join("\n");

    try {
        const response = await ai.models.generateContent({
            model,
            contents: userPrompt,
            config: {
                systemInstruction: buildSystemInstruction(language),
                temperature: 0.3
            }
        });

        const text = response?.text?.trim();
        if (!text) {
            throw new Error("Gemini returned an empty response.");
        }

        return {
            reply: text,
            language,
            aiSource: "gemini",
            model
        };
    } catch (error) {
        console.error("GEMINI ADVISOR ERROR:", error.message || error);
        return {
            reply: buildDeterministicFallback(analysis, language, message),
            language,
            aiSource: "fallback",
            model,
            warning: error.message || "Gemini request failed"
        };
    }
}
