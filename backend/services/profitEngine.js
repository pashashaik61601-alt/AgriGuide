import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "..", "data");

const cropsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "crops.json"), "utf-8"));
const locationsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "locations.json"), "utf-8"));
const mandisData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "mandis.json"), "utf-8"));

const EARTH_RADIUS_KM = 6371;
const ROAD_DISTANCE_FACTOR = 1.25;
const MAX_REGIONAL_MANDIS = 10;

function toRad(deg) {
    return (deg * Math.PI) / 180;
}

function haversineKm(lat1, lng1, lat2, lng2) {
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
            Math.cos(toRad(lat2)) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
}

function roundCurrency(value) {
    return Math.round(value);
}

function roundPrice(value) {
    return Number(value.toFixed(2));
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

// Small deterministic spread (±2.5%) so neighboring mandis rarely tie identically
function deterministicSpread(mandiId, cropName) {
    const key = `${mandiId}:${cropName}`;
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
        hash = (hash * 31 + key.charCodeAt(i)) % 1000;
    }
    return 0.975 + (hash / 1000) * 0.05;
}

/**
 * Computes realistic simulated modal price/kg for any (mandi, crop) pair.
 */
function getMandiCropPrice(mandi, cropName, cropInfo) {
    const cropSpecific = mandi.cropFactors?.[cropName];
    const catFactor = mandi.categoryFactors?.[cropInfo.category];
    const baseFactor = mandi.priceFactor ?? 1.0;

    let multiplier;
    if (cropSpecific !== undefined) {
        multiplier = cropSpecific;
    } else if (catFactor !== undefined) {
        multiplier = (catFactor + baseFactor) / 2;
    } else {
        multiplier = baseFactor;
    }

    const spread = deterministicSpread(mandi.id, cropName);
    return roundPrice(cropInfo.basePricePerKg * multiplier * spread);
}

// Extra lookup index for fast free-text resolution (district/mandal/state names)
function findStateEntry(stateInput) {
    if (!stateInput) return null;
    const norm = String(stateInput).trim().toLowerCase();
    return (
        locationsData.states.find(
            (s) => s.code.toLowerCase() === norm || s.name.toLowerCase() === norm
        ) || null
    );
}

/**
 * Resolves farmer's location from structured { state, district, mandal }
 * and/or legacy free-text `location`.
 */
export function resolveLocation(farmerInput = {}) {
    const stateStr = String(farmerInput.state || "").trim();
    const districtStr = String(farmerInput.district || "").trim();
    const mandalStr = String(farmerInput.mandal || "").trim();
    const rawLocation = String(farmerInput.location || "").trim();

    // 1. Structured State + District match
    const stateEntry = findStateEntry(stateStr);
    if (stateEntry && districtStr) {
        const dNorm = districtStr.toLowerCase();
        const distEntry = stateEntry.districts.find(
            (d) =>
                d.name.toLowerCase() === dNorm ||
                d.name.toLowerCase().includes(dNorm) ||
                dNorm.includes(d.name.toLowerCase().split(" (")[0])
        );
        if (distEntry) {
            // Check if a mandal matches a mandi yard coordinate directly (e.g., Banswada in Kamareddy)
            let coords = { lat: distEntry.lat, lng: distEntry.lng };
            if (mandalStr) {
                const mNorm = mandalStr.toLowerCase();
                const mandiMatch = mandisData.mandis.find(
                    (m) =>
                        m.state === stateEntry.code &&
                        (m.id === mNorm || m.city.toLowerCase().startsWith(mNorm))
                );
                if (mandiMatch) {
                    coords = { lat: mandiMatch.lat, lng: mandiMatch.lng };
                }
            }
            const labelParts = [mandalStr, distEntry.name, stateEntry.code].filter(Boolean);
            return {
                matched: true,
                stateCode: stateEntry.code,
                stateName: stateEntry.name,
                district: distEntry.name,
                mandal: mandalStr || null,
                label: labelParts.join(", "),
                coords
            };
        }
    }

    // 2. Try matching mandal/district/city in free-text across all states
    const searchPool = [mandalStr, districtStr, rawLocation].filter(Boolean).join(" ").toLowerCase();
    if (searchPool) {
        // Check exact district or mandal match first
        for (const s of locationsData.states) {
            for (const d of s.districts) {
                const dBase = d.name.toLowerCase().split(" (")[0];
                if (searchPool.includes(dBase) && dBase.length >= 4) {
                    const labelParts = [mandalStr || null, d.name, s.code].filter(Boolean);
                    return {
                        matched: true,
                        stateCode: s.code,
                        stateName: s.name,
                        district: d.name,
                        mandal: mandalStr || null,
                        label: labelParts.join(", "),
                        coords: { lat: d.lat, lng: d.lng }
                    };
                }
                if (Array.isArray(d.mandals)) {
                    for (const md of d.mandals) {
                        const mdNorm = md.toLowerCase();
                        if (mdNorm.length >= 4 && searchPool.includes(mdNorm)) {
                            return {
                                matched: true,
                                stateCode: s.code,
                                stateName: s.name,
                                district: d.name,
                                mandal: md,
                                label: `${md}, ${d.name}, ${s.code}`,
                                coords: { lat: d.lat, lng: d.lng }
                            };
                        }
                    }
                }
            }
        }
    }

    // 3. State-level fallback if state is known
    if (stateEntry) {
        const labelParts = [mandalStr, districtStr, stateEntry.name].filter(Boolean);
        return {
            matched: true,
            stateCode: stateEntry.code,
            stateName: stateEntry.name,
            district: districtStr || null,
            mandal: mandalStr || null,
            label: labelParts.join(", "),
            coords: { lat: stateEntry.lat, lng: stateEntry.lng }
        };
    }

    return {
        matched: false,
        stateCode: null,
        stateName: stateStr || null,
        district: districtStr || null,
        mandal: mandalStr || null,
        label: rawLocation || [mandalStr, districtStr, stateStr].filter(Boolean).join(", ") || "India",
        coords: null
    };
}

function calculateTransportCost(distanceKm, quantityKg) {
    let vehicleType;
    let baseFee;
    let perKmOneWay;
    let tripsNeeded = 1;

    if (quantityKg <= 500) {
        vehicleType = "Mini Auto / 3-Wheeler";
        baseFee = 220;
        perKmOneWay = 11;
    } else if (quantityKg <= 1500) {
        vehicleType = "Light Tempo (Tata Ace)";
        baseFee = 420;
        perKmOneWay = 16;
    } else if (quantityKg <= 4000) {
        vehicleType = "Medium Pickup Truck";
        baseFee = 750;
        perKmOneWay = 23;
    } else {
        vehicleType = "Heavy Truck (Lorry)";
        baseFee = 1200;
        perKmOneWay = 34;
        tripsNeeded = Math.ceil(quantityKg / 10000);
    }

    const roundTripFactor = distanceKm <= 40 ? 1.5 : 1.75;
    const distanceCost = distanceKm * perKmOneWay * roundTripFactor;
    const total = (baseFee + distanceCost) * tripsNeeded;

    return {
        vehicleType,
        tripsNeeded,
        cost: roundCurrency(total)
    };
}

function getDistanceInfo(mandi, resolvedLoc) {
    if (resolvedLoc.matched && resolvedLoc.coords) {
        const straight = haversineKm(
            resolvedLoc.coords.lat,
            resolvedLoc.coords.lng,
            mandi.lat,
            mandi.lng
        );
        const roadKm = Math.max(6, Math.round(straight * ROAD_DISTANCE_FACTOR));
        return { distanceKm: roadKm, isEstimated: false };
    }
    return { distanceKm: mandi.defaultDistanceKm, isEstimated: true };
}

function evaluateMandiScenario(mandi, cropName, cropInfo, quantityKg, quality, distanceInfo, waitDays) {
    const baseMarketPrice = getMandiCropPrice(mandi, cropName, cropInfo);
    const qualityMult = cropInfo.qualityMultipliers[quality] ?? 1.0;
    const qualitySpoilageFactor = cropInfo.qualitySpoilageFactor[quality] ?? 1.0;

    const day0PricePerKg = baseMarketPrice * qualityMult;
    const trendPerDay = cropInfo.baseTrendPctPerDay + (mandi.trendAdjust?.[cropName] ?? 0);
    const priceGrowthFactor = clamp(1 + trendPerDay * waitDays, 0.85, 1.25);
    const projectedPricePerKg = day0PricePerKg * priceGrowthFactor;

    const grossRevenue = quantityKg * projectedPricePerKg;
    const transport = calculateTransportCost(distanceInfo.distanceKm, quantityKg);
    const storageCost = quantityKg * mandi.dailyStorageRatePerKg * waitDays;

    const transitSpoilagePct = (distanceInfo.distanceKm / 100) * cropInfo.transitSpoilagePer100Km;
    const storageSpoilagePct = cropInfo.spoilageRatePerDay * qualitySpoilageFactor * waitDays;
    const totalSpoilagePct = clamp(transitSpoilagePct + storageSpoilagePct, 0, 0.65);
    const spoilageKg = Number((quantityKg * totalSpoilagePct).toFixed(1));
    const spoilageLoss = grossRevenue * totalSpoilagePct;

    const mandiCess = grossRevenue * (mandi.marketFeePercent / 100);
    const loadingFee = quantityKg * mandi.loadingFeePerKg;
    const marketFees = mandiCess + loadingFee;

    const totalExpenses = transport.cost + storageCost + spoilageLoss + marketFees;
    const netProfit = grossRevenue - totalExpenses;

    return {
        id: mandi.id,
        name: mandi.name,
        nameTe: mandi.nameTe,
        city: mandi.city,
        state: mandi.state,
        demandLevel: mandi.demandLevel,
        distanceKm: distanceInfo.distanceKm,
        isDistanceEstimated: distanceInfo.isEstimated,
        vehicleType: transport.vehicleType,
        tripsNeeded: transport.tripsNeeded,
        waitDays,
        basePricePerKg: roundPrice(baseMarketPrice),
        pricePerKg: roundPrice(projectedPricePerKg),
        day0PricePerKg: roundPrice(day0PricePerKg),
        trendPctPerDay: Number((trendPerDay * 100).toFixed(2)),
        grossRevenue: roundCurrency(grossRevenue),
        transportCost: transport.cost,
        storageCost: roundCurrency(storageCost),
        dailyStorageRatePerKg: mandi.dailyStorageRatePerKg,
        spoilagePct: Number((totalSpoilagePct * 100).toFixed(1)),
        spoilageKg,
        spoilageLoss: roundCurrency(spoilageLoss),
        marketFeePercent: mandi.marketFeePercent,
        loadingFeePerKg: mandi.loadingFeePerKg,
        marketFees: roundCurrency(marketFees),
        totalExpenses: roundCurrency(totalExpenses),
        netProfit: roundCurrency(netProfit),
        effectivePricePerKg: roundPrice(netProfit / quantityKg),
        price: roundPrice(projectedPricePerKg),
        expenses: roundCurrency(totalExpenses),
        profit: roundCurrency(netProfit)
    };
}

function validateAndNormalizeFarmerDetails(input = {}) {
    const crop = String(input.crop || "").trim();
    if (!cropsData.crops[crop]) {
        throw new Error(`Unsupported crop "${crop}". Please select a valid Indian crop from the list.`);
    }

    const quantity = Number(input.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error("Quantity must be a positive number (in KG).");
    }

    const rawQuality = String(input.quality || "Medium").trim();
    const quality = ["High", "Medium", "Low"].includes(rawQuality) ? rawQuality : "Medium";

    const rawStorage = input.storage === "" || input.storage === undefined ? 0 : Number(input.storage);
    if (!Number.isFinite(rawStorage) || rawStorage < 0) {
        throw new Error("Storage capacity must be 0 or more days.");
    }

    const state = String(input.state || "").trim();
    const district = String(input.district || "").trim();
    const mandal = String(input.mandal || "").trim();
    const rawLocation = String(input.location || "").trim();
    const combinedLocation =
        rawLocation || [mandal, district, state].filter(Boolean).join(", ") || "Unknown";

    return {
        farmer: String(input.farmer || "Farmer").trim() || "Farmer",
        crop,
        quantity: Math.round(quantity),
        quality,
        state,
        district,
        mandal,
        location: combinedLocation,
        storage: Math.min(Math.round(rawStorage), 180)
    };
}

export function getMeta() {
    return {
        ...mandisData.meta,
        totalCrops: Object.keys(cropsData.crops).length,
        totalStatesAndUTs: locationsData.states.length,
        totalMandis: mandisData.mandis.length
    };
}

export function getCropCategories() {
    return cropsData.categories;
}

export function getCropProfiles() {
    return cropsData.crops;
}

export function getLocationsData() {
    return locationsData;
}

export function getLocationsList() {
    const flat = [];
    for (const s of locationsData.states) {
        for (const d of s.districts) {
            flat.push({ label: d.name, state: s.code, stateName: s.name });
        }
    }
    return flat;
}

export function getMandis(cropFilter = null) {
    const targetCrop = cropFilter && cropsData.crops[cropFilter] ? cropFilter : null;
    return mandisData.mandis.map((m) => {
        const prices = {};
        if (targetCrop) {
            prices[targetCrop] = getMandiCropPrice(m, targetCrop, cropsData.crops[targetCrop]);
        } else {
            for (const [cName, cInfo] of Object.entries(cropsData.crops)) {
                prices[cName] = getMandiCropPrice(m, cName, cInfo);
            }
        }
        return {
            id: m.id,
            name: m.name,
            nameTe: m.nameTe,
            city: m.city,
            state: m.state,
            demandLevel: m.demandLevel,
            marketFeePercent: m.marketFeePercent,
            loadingFeePerKg: m.loadingFeePerKg,
            dailyStorageRatePerKg: m.dailyStorageRatePerKg,
            prices
        };
    });
}

export function analyzeFarmerMarkets(rawFarmerDetails) {
    const farmerDetails = validateAndNormalizeFarmerDetails(rawFarmerDetails);
    const cropInfo = cropsData.crops[farmerDetails.crop];
    const resolvedLoc = resolveLocation(farmerDetails);

    // Evaluate all 42 mandis with distances
    const allEvaluated = mandisData.mandis.map((mandi) => {
        const distanceInfo = getDistanceInfo(mandi, resolvedLoc);
        return {
            mandi,
            distanceInfo,
            scenario: evaluateMandiScenario(
                mandi,
                farmerDetails.crop,
                cropInfo,
                farmerDetails.quantity,
                farmerDetails.quality,
                distanceInfo,
                0
            )
        };
    });

    // National highest-price benchmark for context
    const nationalBestPriceEntry = [...allEvaluated].sort(
        (a, b) => b.scenario.pricePerKg - a.scenario.pricePerKg
    )[0];

    // Pick the 10 nearest regional mandis so recommendations are always realistic & drivable
    const regionalPool = [...allEvaluated]
        .sort((a, b) => a.distanceInfo.distanceKm - b.distanceInfo.distanceKm)
        .slice(0, MAX_REGIONAL_MANDIS);

    const todayResults = regionalPool
        .map((e) => e.scenario)
        .sort((a, b) => b.netProfit - a.netProfit);

    const closest = [...todayResults].sort((a, b) => a.distanceKm - b.distanceKm)[0];
    const highestPrice = [...todayResults].sort((a, b) => b.pricePerKg - a.pricePerKg)[0];
    const bestToday = todayResults[0];
    const runnerUpToday = todayResults[1] ?? null;

    todayResults.forEach((m, index) => {
        m.rank = index + 1;
        m.badges = [];
        if (m.id === bestToday.id) m.badges.push("best_profit");
        if (closest && m.id === closest.id) m.badges.push("closest");
        if (highestPrice && m.id === highestPrice.id) m.badges.push("highest_price");
        m.profitDiffFromBest = roundCurrency(m.netProfit - bestToday.netProfit);
    });

    // Evaluate sell timing across the regional pool within farmer's storage capacity
    const maxEvalDays = Math.min(farmerDetails.storage, Math.max(cropInfo.maxSafeStorageDays, 7), 14);
    const candidateDaysSet = new Set([0]);
    for (const d of [2, 3, 5, 7, 10, 14]) {
        if (d <= maxEvalDays) candidateDaysSet.add(d);
    }
    if (maxEvalDays > 0) candidateDaysSet.add(maxEvalDays);
    const candidateDays = [...candidateDaysSet].sort((a, b) => a - b);

    let bestOverall = bestToday;
    const timingOptions = [];

    for (const day of candidateDays) {
        let bestForDay = null;
        for (const entry of regionalPool) {
            const scenario = evaluateMandiScenario(
                entry.mandi,
                farmerDetails.crop,
                cropInfo,
                farmerDetails.quantity,
                farmerDetails.quality,
                entry.distanceInfo,
                day
            );
            if (!bestForDay || scenario.netProfit > bestForDay.netProfit) {
                bestForDay = scenario;
            }
            if (scenario.netProfit > bestOverall.netProfit) {
                bestOverall = scenario;
            }
        }
        timingOptions.push({
            waitDays: day,
            mandiId: bestForDay.id,
            mandiName: bestForDay.name,
            mandiNameTe: bestForDay.nameTe,
            pricePerKg: bestForDay.pricePerKg,
            storageCost: bestForDay.storageCost,
            spoilageLoss: bestForDay.spoilageLoss,
            spoilagePct: bestForDay.spoilagePct,
            transportCost: bestForDay.transportCost,
            marketFees: bestForDay.marketFees,
            netProfit: bestForDay.netProfit,
            diffVsSellToday: roundCurrency(bestForDay.netProfit - bestToday.netProfit)
        });
    }

    const extraGainByWaiting = roundCurrency(bestOverall.netProfit - bestToday.netProfit);
    const shouldWait = bestOverall.waitDays > 0 && extraGainByWaiting > 100;

    return {
        meta: getMeta(),
        farmerDetails,
        locationInfo: {
            input: farmerDetails.location,
            state: resolvedLoc.stateName,
            district: resolvedLoc.district,
            mandal: resolvedLoc.mandal,
            matchedHub: resolvedLoc.matched ? resolvedLoc.label : null,
            isDistanceEstimated: !resolvedLoc.matched
        },
        cropProfile: {
            crop: farmerDetails.crop,
            category: cropInfo.category,
            labelEn: cropInfo.labelEn,
            labelTe: cropInfo.labelTe,
            perishability: cropInfo.perishability,
            storageType: cropInfo.storageType,
            spoilageRatePerDayPct: Number((cropInfo.spoilageRatePerDay * 100).toFixed(2)),
            maxSafeStorageDays: cropInfo.maxSafeStorageDays,
            qualityMultiplier: cropInfo.qualityMultipliers[farmerDetails.quality]
        },
        todayResults,
        highlights: {
            bestToday: {
                id: bestToday.id,
                name: bestToday.name,
                nameTe: bestToday.nameTe,
                netProfit: bestToday.netProfit,
                pricePerKg: bestToday.pricePerKg,
                distanceKm: bestToday.distanceKm
            },
            runnerUpToday: runnerUpToday
                ? {
                      id: runnerUpToday.id,
                      name: runnerUpToday.name,
                      nameTe: runnerUpToday.nameTe,
                      netProfit: runnerUpToday.netProfit,
                      profitGap: roundCurrency(bestToday.netProfit - runnerUpToday.netProfit)
                  }
                : null,
            closestMandi: closest
                ? {
                      id: closest.id,
                      name: closest.name,
                      nameTe: closest.nameTe,
                      distanceKm: closest.distanceKm,
                      netProfit: closest.netProfit
                  }
                : null,
            highestPriceMandi: highestPrice
                ? {
                      id: highestPrice.id,
                      name: highestPrice.name,
                      nameTe: highestPrice.nameTe,
                      pricePerKg: highestPrice.pricePerKg,
                      netProfit: highestPrice.netProfit,
                      distanceKm: highestPrice.distanceKm
                  }
                : null,
            nationalBestPriceHub: nationalBestPriceEntry
                ? {
                      id: nationalBestPriceEntry.scenario.id,
                      name: nationalBestPriceEntry.scenario.name,
                      nameTe: nationalBestPriceEntry.scenario.nameTe,
                      state: nationalBestPriceEntry.scenario.state,
                      pricePerKg: nationalBestPriceEntry.scenario.pricePerKg,
                      distanceKm: nationalBestPriceEntry.scenario.distanceKm,
                      netProfit: nationalBestPriceEntry.scenario.netProfit
                  }
                : null
        },
        timingAdvice: {
            action: shouldWait ? "WAIT" : "SELL_NOW",
            recommendedWaitDays: shouldWait ? bestOverall.waitDays : 0,
            recommendedMandiId: shouldWait ? bestOverall.id : bestToday.id,
            recommendedMandiName: shouldWait ? bestOverall.name : bestToday.name,
            recommendedMandiNameTe: shouldWait ? bestOverall.nameTe : bestToday.nameTe,
            projectedNetProfit: shouldWait ? bestOverall.netProfit : bestToday.netProfit,
            extraGainVsToday: shouldWait ? extraGainByWaiting : 0,
            maxEvaluatedDays: maxEvalDays,
            options: timingOptions
        }
    };
}
