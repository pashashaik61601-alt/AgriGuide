import assert from "node:assert/strict";
import {
    analyzeFarmerMarkets,
    getCropProfiles,
    getLocationsData,
    getMeta
} from "../services/profitEngine.js";
import { detectLanguage } from "../services/advisorService.js";

// 0. Dataset completeness assertions
const meta = getMeta();
const crops = getCropProfiles();
const locData = getLocationsData();

const states = locData.states.filter((s) => s.type === "state");
const uts = locData.states.filter((s) => s.type === "ut");
assert.equal(states.length, 28, "Must have all 28 Indian states");
assert.equal(uts.length, 8, "Must have all 8 Indian union territories");
assert.ok(Object.keys(crops).length >= 55, `Expected 55+ Indian crops, got ${Object.keys(crops).length}`);

const ts = locData.states.find((s) => s.code === "TS");
const ap = locData.states.find((s) => s.code === "AP");
assert.equal(ts.districts.length, 33, "Telangana must have all 33 districts");
assert.equal(ap.districts.length, 28, "Andhra Pradesh must have all 28 districts (2026)");
assert.ok(ap.districts.some((d) => d.name === "Markapuram"), "AP must include Markapuram");
assert.ok(ap.districts.some((d) => d.name === "Polavaram"), "AP must include Polavaram");

const kamareddy = ts.districts.find((d) => d.name === "Kamareddy");
assert.ok(kamareddy, "Telangana must include Kamareddy district");
assert.equal(kamareddy.mandals.length, 25, "Kamareddy must have all 25 official mandals");
assert.ok(kamareddy.mandals.includes("Banswada"));
assert.ok(kamareddy.mandals.includes("Bhiknoor"));
assert.ok(kamareddy.mandals.includes("Dongli"));
assert.ok(kamareddy.mandals.includes("Mohammadnagar"));

// 1. Kamareddy farmer growing Maize (structured state + district + mandal)
const kamareddyMaize = analyzeFarmerMarkets({
    farmer: "Srinivas",
    crop: "Maize",
    quantity: 2000,
    quality: "High",
    state: "TS",
    district: "Kamareddy",
    mandal: "Bhiknoor",
    storage: 7
});
assert.equal(kamareddyMaize.locationInfo.district, "Kamareddy");
assert.equal(kamareddyMaize.locationInfo.mandal, "Bhiknoor");
assert.equal(kamareddyMaize.locationInfo.isDistanceEstimated, false);
assert.equal(kamareddyMaize.todayResults.length, 10, "Should return 10 nearest regional mandis");
assert.ok(
    kamareddyMaize.todayResults.some((m) => m.id === "kamareddy"),
    "Kamareddy Market Yard must appear in nearest mandis"
);
assert.ok(
    kamareddyMaize.todayResults.some((m) => m.id === "nizamabad"),
    "Nizamabad Market Yard must appear in nearest mandis"
);
assert.ok(
    !kamareddyMaize.todayResults.some((m) => m.id === "srinagar"),
    "Distant Srinagar mandi must NOT crowd Kamareddy's local comparison"
);

// 2. Banswada mandal coordinate check (closer to Banswada Market Yard)
const banswadaRice = analyzeFarmerMarkets({
    farmer: "Prakash",
    crop: "Rice",
    quantity: 1500,
    quality: "Medium",
    state: "TS",
    district: "Kamareddy",
    mandal: "Banswada",
    storage: 10
});
assert.equal(banswadaRice.highlights.closestMandi.id, "banswada");

// 3. Pan-India regional check: Punjab farmer growing Wheat
const punjabWheat = analyzeFarmerMarkets({
    farmer: "Gurpreet",
    crop: "Wheat",
    quantity: 3000,
    quality: "High",
    state: "PB",
    district: "Ludhiana (Khanna)",
    storage: 14
});
assert.ok(
    punjabWheat.todayResults.some((m) => m.id === "khanna" || m.id === "karnal"),
    "Punjab farmer must see northern grain mandis"
);

// 4. Arithmetic consistency across new crops (Turmeric, Cotton, Mango, Cumin)
for (const crop of ["Turmeric", "Cotton", "Mango", "Cumin", "Groundnut", "Soybean", "Tomato", "Chilli"]) {
    const res = analyzeFarmerMarkets({
        farmer: "Test",
        crop,
        quantity: 1000,
        quality: "Medium",
        state: "TS",
        district: "Kamareddy",
        mandal: "Kamareddy",
        storage: 5
    });
    for (const m of res.todayResults) {
        const expSum = m.transportCost + m.storageCost + m.spoilageLoss + m.marketFees;
        assert.ok(Math.abs(m.totalExpenses - expSum) <= 2, `Expenses mismatch for ${crop}@${m.name}`);
        assert.ok(Math.abs(m.netProfit - (m.grossRevenue - m.totalExpenses)) <= 2, `Profit mismatch for ${crop}@${m.name}`);
    }
    for (let i = 1; i < res.todayResults.length; i++) {
        assert.ok(res.todayResults[i - 1].netProfit >= res.todayResults[i].netProfit);
    }
}

// 5. Language detection
assert.equal(detectLanguage("Which mandi gives best profit?", "auto"), "en");
assert.equal(detectLanguage("కామారెడ్డిలో మొక్కజొన్న ధర ఎంత?", "auto"), "te");
assert.equal(detectLanguage("Kamareddy lo maize ekkada ammithe labham?", "auto"), "te");

console.log("ALL PAN-INDIA TESTS PASSED");
console.log("META:", meta);
console.log("Kamareddy Bhiknoor Maize Best:", kamareddyMaize.highlights.bestToday);
console.log("Kamareddy Banswada Rice Closest:", banswadaRice.highlights.closestMandi);
console.log("Punjab Ludhiana Wheat Best:", punjabWheat.highlights.bestToday);
