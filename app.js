"use strict";

/* ============================================================================
 * DOCUMENTATIE: CANON.guitar (Basisvormen & Transpositie-tabellen)
 * ----------------------------------------------------------------------------
 * Wat betekent CANON.guitar?
 * Dit object bevat de referentie-greepvormen ("basisvormen") voor gitaar per
 * akkoordkwaliteit (maj, m, 7, maj7, m7, sus4, sus2, 6, m6, add9, 9, m9, maj9,
 * dim, dim7, aug, m7b5, 7sus4).
 *
 * Hoe is de structuur opgebouwd?
 *   CANON.guitar[kwaliteit][referentieRoot] = [
 *     [snaar6, snaar5, snaar4, snaar3, snaar2, snaar1], // Voicing #1
 *     [snaar6, snaar5, snaar4, snaar3, snaar2, snaar1]  // Voicing #2 (optioneel)
 *   ]
 *
 * Belangrijke regels bij het vullen:
 * 1. Snaarvolgorde (6 getallen van dik naar dun):
 *    [lage E (6), A (5), D (4), G (3), B (2), hoge e (1)].
 * 2. Fretwaarden per snaar:
 *    -1 = snaar niet aanslaan ("x")
 *     0 = open snaar
 *     1..22 = fretnummer
 * 3. Sleutel (`referentieRoot`, bijv. 0=C, 2=D, 4=E, 5=F, 7=G, 9=A, 11=B):
 *    Dit getal (0..11, gelijk aan NOTE_NAMES) geeft aan bij welke grondtoon
 *    deze basisvorm hoort. Het bepaalt NIET de uiteindelijke akkoordgrondtoon
 *    (`requestedRoot`), maar dient als referentiepunt om de verschuiving
 *    (`baseDistance = (requestedRoot - tableRoot + 12) % 12`) over de hals uit
 *    te rekenen. Zet een greep dus altijd onder de sleutel van zijn eigen vorm.
 * 4. Meerdere voicings per sleutel & lege kwaliteiten:
 *    - Gebruik een array van fret-arrays `[[...], [...]]` voor meerdere
 *      grepen bij dezelfde referentie-grondtoon (of een losse array `[...]`
 *      voor 1 vorm).
 *    - Een kwaliteit mag ook leeg (`{}`) of `[]` zijn als er nog geen
 *      basisvormen voor zijn geregistreerd.
 * 5. Extra / losse grepen onder `shapes` MET expliciete grondtoon (`root`):
 *    - Gebruik onder `shapes` objecten met `{ root: <0..11>, frets: [snaar6..snaar1] }`
 *      (of `{ root: <0..11>, shapes: [[...], [...]] }`), of een array van zulke
 *      objecten.
 *    - `root` geeft de grondtoon (`0..11`) aan waarvoor de opgegeven `frets`
 *      zijn geschreven (bijv. `root: 4` voor E). Bij het berekenen van een
 *      ander akkoord (`requestedRoot`) transponeert de app automatisch met
 *      `shift = (requestedRoot - root + 12) % 12` (+ optioneel octaven),
 *      zodat bijvoorbeeld een greep voor Edim7 (`root: 4`) niet ongetransponeerd
 *      als Bdim7 verschijnt.
 * ============================================================================ */
const CANON = {
    guitar: {
        maj: {
            0: [[-1, 3, 2, 0, 1, 0]], // c
            2: [[-1, -1, 0, 2, 3, 2]], // D
            4: [[0, 2, 2, 1, 0, 0]],   // E
            5: [[1, 3, 3, 2, 1, 1]],   // F
            7: [[3, 2, 0, 0, 0, 3]],   // G
            9: [[-1, 0, 2, 2, 2, 0]],  // A
            11: [[-1, 2, 4, 4, 4, 2]]  // B
        },
        m: {
            2: [[-1, -1, 0, 2, 3, 1]],
            4: [[0, 2, 2, 0, 0, 0]],
            9: [[-1, 0, 2, 2, 1, 0]]
        },
        '7': {
            0: [[-1, 3, 2, 3, 1, 0], [-1, 3,2,3,-1, -1]],
            2: [[-1, -1, 0, 2, 1, 2]],
            4: [[0, 2, 0, 1, 0, 0]],
            5: [[1, 3, 1, 2, 1, 1]],
            7: [[3, 2, 0, 0, 0, 1]],
            9: [[-1, 0, 2, 0, 2, 0]],
            11: [[-1, 2, 1, 2, 0, 2]]
        },
        maj7: {
            0: [[-1, 3, 2, 0, 0, 0], [-1,3,2,4,-1,-1]],
            2: [[-1, -1, 0, 2, 2, 2]],
            4: [[0, 2, 1, 1, 0, 0]],
            5: [[1, 3, 2, 2, 1, 1]],
            7: [[3, 2, 0, 0, 0, 2]],
            9: [[-1, 0, 2, 1, 2, 0]]
        },
        m7: {
			0: [[-1, 3, 1, 3,-1, -1]],
            2: [[-1, -1, 0, 2, 1, 1]],
            4: [[0, 2, 0, 0, 0, 0]],
            9: [[-1, 0, 2, 0, 1, 0]],
            11: [[-1, 2, 0, 2, 0, 2]]
        },
        sus4: {
            2: [[-1, -1, 0, 2, 3, 3]],
            4: [[0, 2, 2, 2, 0, 0]],
            7: [[3, 3, 0, 0, 1, 3]],
            9: [[-1, 0, 2, 2, 3, 0]]
        },
        sus2: {
            2: [[-1, -1, 0, 2, 3, 0]],
            4: [[0, 2, 4, 4, 0, 0]],
            9: [[-1, 0, 2, 2, 0, 0]]
        },
        '6': {
            0: [[-1, 3, 2, 2, 1, 0],[-1, 3, 2, 2, -1, -1]],
            2: [[-1, -1, 0, 2, 0, 2]],
            4: [[0, 2, 2, 1, 2, 0]],
            7: [[3, 2, 0, 0, 0, 0]],
            9: [[-1, 0, 2, 2, 2, 2]]
        },
        m6: {
            2: [[-1, -1, 0, 2, 0, 1]],
            4: [[0, 2, 2, 0, 2, 0]],
            9: [[-1, 0, 2, 2, 1, 2]]
        },
        add9: {
            0: [[-1, 3, 2, 0, 3, 3]],
            4: [[0, 2, 2, 1, 0, 2]],
            9: [[-1, 0, 2, 4, 2, 0]]
        },
        '9': {
            0: [[-1, 3, 2, 3, 3, -1]],
            4: [[0, 2, 0, 1, 0, 2]]
        },
        m9: {
            0: [[-1, 3, 1, 3, 3, -1]]
        },
        maj9: {
            0: [[-1, 3, 2, 4, 3, -1]]
        },
        dim: {
            0: [[-1, 3, 4, 5, 4, -1]]
        },
        dim7: {
            0: [[-1, 3, 4, 2, 4, -1]],
            
            shapes: [{ root: 4, frets: [-1, -1, 2, 3, 2, 3] },
					 { root: 9, frets: [-1, -1, 1, 2, 1, 2] },
					 { root: 0, frets: [-1, -1, 1, 2, 1, 2] },
					 { root: 6, frets: [-1, -1, 1, 2, 1, 2] }
			]
        },
        aug: {
            0: [[-1, 3, 2, 1, 1, 0]],
			2: [[-1, -1, 0, 3, 3, 2]]
        },
        m7b5: {
            0: [[-1, 3, 4, 3, 4, -1]],
            4: [[-1, -1, 2, 3, 3, 3]],
            11: [[-1, 2, 3, 2, 3, -1]]
        },
        '7sus4': {
            0: [[-1, 3, 3, 3, 1, 1]],
            2: [[-1, -1, 0, 2, 1, 3]]
        }
    }
};

const ROMAN_TYPE = {
    maj: { minor: false, sfx: '', intervals: [[0, '1'], [4, '3'], [7, '5']] },
    m: { minor: true, sfx: '', intervals: [[0, '1'], [3, 'b3'], [7, '5']] },
    '7': { minor: false, sfx: '7', intervals: [[0, '1'], [4, '3'], [7, '5'], [10, 'b7']] },
    maj7: { minor: false, sfx: 'Δ', intervals: [[0, '1'], [4, '3'], [7, '5'], [11, '7']] },
    m7: { minor: true, sfx: '7', intervals: [[0, '1'], [3, 'b3'], [7, '5'], [10, 'b7']] },
    sus4: { minor: false, sfx: 'sus4', intervals: [[0, '1'], [5, '4'], [7, '5']] },
    sus2: { minor: false, sfx: 'sus2', intervals: [[0, '1'], [2, '2'], [7, '5']] },
    '7sus4': { minor: false, sfx: '7sus4', intervals: [[0, '1'], [5, '4'], [7, '5'], [10, 'b7']] },
    '6': { minor: false, sfx: '6', intervals: [[0, '1'], [4, '3'], [7, '5'], [9, '6']] },
    m6: { minor: true, sfx: '6', intervals: [[0, '1'], [3, 'b3'], [7, '5'], [9, '6']] },
    '9': { minor: false, sfx: '9', intervals: [[0, '1'], [4, '3'], [7, '5'], [10, 'b7'], [2, '9']] },
    m9: { minor: true, sfx: '9', intervals: [[0, '1'], [3, 'b3'], [7, '5'], [10, 'b7'], [2, '9']] },
    maj9: { minor: false, sfx: 'maj9', intervals: [[0, '1'], [4, '3'], [7, '5'], [11, '7'], [2, '9']] },
    add9: { minor: false, sfx: 'add9', intervals: [[0, '1'], [4, '3'], [7, '5'], [2, '9']] },
    dim: { minor: true, sfx: '°', intervals: [[0, '1'], [3, 'b3'], [6, 'b5']] },
    dim7: { minor: true, sfx: '°7', intervals: [[0, '1'], [3, 'b3'], [6, 'b5'], [9, 'bb7']] },
    aug: { minor: false, sfx: '+ of #5', intervals: [[0, '1'], [4, '3'], [8, '#5']] },
    m7b5: { minor: true, sfx: 'ø7', intervals: [[0, '1'], [3, 'b3'], [6, 'b5'], [10, 'b7']] }
};

const INTERVAL_ROLE_STYLES = {
    root: {
        key: "root",
        fill: "#34d399",
        ringStroke: "#34d399",
        textColor: "#030712",
        shortLabel: "R"
    },
    third: {
        key: "third",
        fill: "#38bdf8",
        textColor: "#030712",
        shortLabel: "3"
    },
    fifth: {
        key: "fifth",
        fill: "#fbbf24",
        textColor: "#030712",
        shortLabel: "5"
    },
    seventh: {
        key: "seventh",
        fill: "#f472b6",
        textColor: "#030712",
        shortLabel: "7"
    },
    extension: {
        key: "extension",
        fill: "#a78bfa",
        textColor: "#030712",
        shortLabel: "9"
    },
    other: {
        key: "other",
        fill: "#ef4444",
        textColor: "#f8fafc",
        shortLabel: "!"
    }
};

function getIntervalRoleByLabel(intervalLabel) {
    const clean = String(intervalLabel || "").trim();
    if (clean === "1") return INTERVAL_ROLE_STYLES.root;
    if (/3$/.test(clean)) return INTERVAL_ROLE_STYLES.third;
    if (/5$/.test(clean)) return INTERVAL_ROLE_STYLES.fifth;
    if (/(6|7)$/.test(clean)) return INTERVAL_ROLE_STYLES.seventh;
    if (/(2|4|9|11|13)$/.test(clean)) return INTERVAL_ROLE_STYLES.extension;
    return INTERVAL_ROLE_STYLES.other;
}

function getChordToneRole(notePitch, requestedRoot, quality) {
    const semitoneOffset = ((notePitch - requestedRoot) % 12 + 12) % 12;
    if (semitoneOffset === 0) {
        return { ...INTERVAL_ROLE_STYLES.root, intervalText: "1", inChord: true };
    }

    const chordInfo = ROMAN_TYPE[quality];
    if (chordInfo && Array.isArray(chordInfo.intervals)) {
        const match = chordInfo.intervals.find(([semi]) => ((semi % 12) + 12) % 12 === semitoneOffset);
        if (match) {
            const role = getIntervalRoleByLabel(match[1]);
            return {
                ...role,
                intervalText: formatAccidentalText(match[1]),
                inChord: true
            };
        }
    }

    const fallbackMap = {
        1: "♭2",
        2: "2",
        3: "♭3",
        4: "3",
        5: "4",
        6: "♭5",
        7: "5",
        8: "♯5",
        9: "6",
        10: "♭7",
        11: "7"
    };
    return {
        ...INTERVAL_ROLE_STYLES.other,
        intervalText: fallbackMap[semitoneOffset] || "?",
        inChord: false
    };
}

function validateChordAgainstRomanType(frets, requestedRoot, quality) {
    const chordInfo = ROMAN_TYPE[quality];
    if (!chordInfo || !Array.isArray(chordInfo.intervals)) {
        return { isValid: true, warnings: [] };
    }

    const expectedOffsets = new Set(
        chordInfo.intervals.map(([semi]) => ((semi % 12) + 12) % 12)
    );
    const playedOffsets = new Set();
    const extraNotes = [];

    frets.forEach((fret, stringIdx) => {
        if (fret === -1) return;
        const notePitch = (OPEN_STRING_PITCHES[stringIdx] + fret) % 12;
        const offset = ((notePitch - requestedRoot) % 12 + 12) % 12;
        playedOffsets.add(offset);

        if (!expectedOffsets.has(offset)) {
            const noteName = getChordNoteDisplayName(notePitch, quality);
            extraNotes.push(`${noteName} (niet in ${quality})`);
        }
    });

    const missingIntervals = [];
    chordInfo.intervals.forEach(([semi, label]) => {
        const offset = ((semi % 12) + 12) % 12;
        if (!playedOffsets.has(offset)) {
            const isOmissibleFifth = (label === "5" && offset === 7 && chordInfo.intervals.length >= 4);
            if (!isOmissibleFifth) {
                missingIntervals.push(formatAccidentalText(label));
            }
        }
    });

    const warnings = [];
    if (extraNotes.length > 0) {
        warnings.push(`Vreemde toon: ${[...new Set(extraNotes)].join(", ")}`);
    }
    if (missingIntervals.length > 0) {
        warnings.push(`Ontbrekend interval: ${missingIntervals.join(", ")}`);
    }

    return {
        isValid: warnings.length === 0,
        warnings
    };
}

const ACC_STR = { '-2': '\u266d\u266d', '-1': '\u266d', 0: '', 1: '\u266f', 2: '\u266f\u266f' };
const ENHARMONIC = {
    1: ['C\u266f', 'D\u266d'],
    3: ['D\u266f', 'E\u266d'],
    6: ['F\u266f', 'G\u266d'],
    8: ['G\u266f', 'A\u266d'],
    10: ['A\u266f', 'B\u266d']
};

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

function formatAccidentalText(text) {
    if (!text) return "";
    return String(text).replace(/([A-Ga-g])(##|bb|#|b)/g, (_, letter, acc) => {
        const upperLetter = letter.toUpperCase();
        if (acc === "##") return `${upperLetter}${ACC_STR[2]}`;
        if (acc === "bb") return `${upperLetter}${ACC_STR[-2]}`;
        if (acc === "#") return `${upperLetter}${ACC_STR[1]}`;
        if (acc === "b") return `${upperLetter}${ACC_STR[-1]}`;
        return `${upperLetter}${acc}`;
    });
}

function getPitchDisplayName(pitchIndex, preferAccidental = null) {
    const normalizedPitch = ((pitchIndex % 12) + 12) % 12;
    if (ENHARMONIC[normalizedPitch]) {
        if (preferAccidental === "flat") return ENHARMONIC[normalizedPitch][1];
        if (preferAccidental === "sharp") return ENHARMONIC[normalizedPitch][0];
    }
    return formatAccidentalText(NOTE_NAMES[normalizedPitch] || "C");
}

function getAccidentalPreferenceByQuality(quality) {
    const chordInfo = ROMAN_TYPE[quality];
    if (chordInfo && chordInfo.minor === true) {
        return "flat";
    }
    return "sharp";
}

function getChordNoteDisplayName(pitchIndex, quality) {
    return getPitchDisplayName(pitchIndex, getAccidentalPreferenceByQuality(quality));
}

const OPEN_STRING_PITCHES = [4, 9, 2, 7, 11, 4];
const STRING_LABELS = ["E", "A", "D", "G", "B", "e"];

const CIRCLE_OF_FIFTHS = [
    { root: 0,  label: "C",       relMinor: "Am",      minorRoot: 9 },
    { root: 7,  label: "G",       relMinor: "Em",      minorRoot: 4 },
    { root: 2,  label: "D",       relMinor: "Bm",      minorRoot: 11 },
    { root: 9,  label: "A",       relMinor: "F#m",     minorRoot: 6 },
    { root: 4,  label: "E",       relMinor: "C#m",     minorRoot: 1 },
    { root: 11, label: "B",       relMinor: "G#m",     minorRoot: 8 },
    { root: 6,  label: "F#/Gb",   relMinor: "D#m/Ebm", minorRoot: 3 },
    { root: 1,  label: "Db/C#",   relMinor: "Bbm/A#m", minorRoot: 10 },
    { root: 8,  label: "Ab/G#",   relMinor: "Fm",      minorRoot: 5 },
    { root: 3,  label: "Eb/D#",   relMinor: "Cm",      minorRoot: 0 },
    { root: 10, label: "Bb/A#",   relMinor: "Gm",      minorRoot: 7 },
    { root: 5,  label: "F",       relMinor: "Dm",      minorRoot: 2 }
];

function normalizeShapes(rawEntry, fallbackRoot = null) {
    if (!rawEntry) return [];

    if (!Array.isArray(rawEntry) && typeof rawEntry === "object") {
        const entryRoot = typeof rawEntry.root === "number" ? rawEntry.root : fallbackRoot;
        if (Array.isArray(rawEntry.frets) && rawEntry.frets.length === 6) {
            return [{ tableRoot: entryRoot, frets: rawEntry.frets }];
        }
        if (Array.isArray(rawEntry.shapes)) {
            return normalizeShapes(rawEntry.shapes, entryRoot);
        }
        return [];
    }

    if (!Array.isArray(rawEntry) || rawEntry.length === 0) return [];

    if (typeof rawEntry[0] === "number") {
        return rawEntry.length === 6 ? [{ tableRoot: fallbackRoot, frets: rawEntry }] : [];
    }

    const result = [];
    for (const item of rawEntry) {
        if (Array.isArray(item) && item.length === 6 && typeof item[0] === "number") {
            result.push({ tableRoot: fallbackRoot, frets: item });
        } else if (item && typeof item === "object") {
            const itemRoot = typeof item.root === "number" ? item.root : fallbackRoot;
            if (Array.isArray(item.frets) && item.frets.length === 6) {
                result.push({ tableRoot: itemRoot, frets: item.frets });
            } else if (Array.isArray(item.shapes)) {
                result.push(...normalizeShapes(item.shapes, itemRoot));
            }
        }
    }
    return result;
}

let currentRoot = 4; // Standaard E
let currentQuality = Object.keys(CANON.guitar)[0] || "maj";
let diagramLabelMode = "intervals";

function getQualityPillNotations(quality) {
    const primary = formatAccidentalText(quality).trim();
    const info = ROMAN_TYPE[quality];
    if (!info) return primary ? [primary] : [];

    let secondary = "";
    if (quality === "m") {
        secondary = "m";
    } else if (info.minor) {
        const clean = formatAccidentalText(info.sfx).trim();
        secondary = clean ? (clean.startsWith("m") ? clean : `m${clean}`) : "m";
    } else {
        const clean = formatAccidentalText(info.sfx).trim();
        secondary = clean || "maj";
    }

    const notations = [];
    if (primary) notations.push(primary);
    if (secondary && !notations.includes(secondary)) {
        notations.push(secondary);
    }
    return notations;
}

function renderQualityPills() {
    const container = document.getElementById("qualityPillsContainer");
    if (!container) return;

    container.innerHTML = "";
    const qualities = Object.keys(CANON.guitar);

    qualities.forEach((quality) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `quality-pill ${quality === currentQuality ? "active" : ""}`;
        btn.dataset.quality = quality;
        btn.setAttribute("aria-pressed", String(quality === currentQuality));

        const notations = getQualityPillNotations(quality);
        const pillsContent = notations.length > 1
            ? `<span class="q-key">${notations[0]}</span><span class="q-sfx">${notations[1]}</span>`
            : `<span class="q-key">${notations[0] || formatAccidentalText(quality)}</span>`;

        btn.innerHTML = pillsContent;

        btn.addEventListener("click", () => {
            currentQuality = quality;
            syncAndCalculate();
        });

        container.appendChild(btn);
    });
}

function formatChordName(rootIndex, quality) {
    const rootName = getChordNoteDisplayName(rootIndex, quality);
    const chordInfo = ROMAN_TYPE[quality] || { minor: false, sfx: quality };
    const minorPrefix = quality === "m"
        ? "m"
        : (chordInfo.minor && !chordInfo.sfx.startsWith("m") ? "m" : "");
    const cleanSfx = formatAccidentalText(chordInfo.sfx);
    return `${rootName}${minorPrefix}${cleanSfx}`;
}

function createRingWedgePath(cx, cy, rOuter, rInner, startRad, endRad) {
    const x1 = cx + rOuter * Math.cos(startRad);
    const y1 = cy + rOuter * Math.sin(startRad);
    const x2 = cx + rOuter * Math.cos(endRad);
    const y2 = cy + rOuter * Math.sin(endRad);
    const x3 = cx + rInner * Math.cos(endRad);
    const y3 = cy + rInner * Math.sin(endRad);
    const x4 = cx + rInner * Math.cos(startRad);
    const y4 = cy + rInner * Math.sin(startRad);

    return [
        `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
        `A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
        `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
        `A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
        "Z"
    ].join(" ");
}

function renderCircleOfFifths(selectedRoot, selectedQuality) {
    const container = document.getElementById("circleOfFifthsContainer");
    if (!container) return;

    const size = 300;
    const cx = size / 2;
    const cy = size / 2;

    const outerR = 144;
    const midR = 96;
    const innerR = 52;
    const outerLabelR = 120;
    const innerLabelR = 74;

    const qualityInfo = ROMAN_TYPE[selectedQuality] || { minor: false, sfx: "" };
    const isMinorActive = Boolean(qualityInfo.minor);

    let svg = `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactieve Kwintencirkel">`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${outerR + 2}" fill="#030712" stroke="#334155" stroke-width="2" />`;

    const sliceAngle = (2 * Math.PI) / 12;

    CIRCLE_OF_FIFTHS.forEach((item, index) => {
        const centerAngle = (-Math.PI / 2) + index * sliceAngle;
        const startRad = centerAngle - sliceAngle / 2;
        const endRad = centerAngle + sliceAngle / 2;

        const isOuterActive = (!isMinorActive && item.root === selectedRoot);
        const outerPath = createRingWedgePath(cx, cy, outerR, midR, startRad, endRad);
        const lx = cx + outerLabelR * Math.cos(centerAngle);
        const ly = cy + outerLabelR * Math.sin(centerAngle);
        const formattedOuterLabel = formatAccidentalText(item.label);
        const outerFontSize = formattedOuterLabel.length > 4 ? "8.8" : (formattedOuterLabel.length > 2 ? "10.2" : "13.5");
        const outerFill = isOuterActive ? "#059669" : "#1e293b";
        const outerStroke = isOuterActive ? "#6ee7b7" : "#0f172a";
        const outerStrokeWidth = isOuterActive ? "2.5" : "1.5";

        svg += `<g class="cof-segment ${isOuterActive ? 'active' : ''}" data-root="${item.root}" data-quality="maj" role="button" aria-label="${formattedOuterLabel} Majeur">`;
        svg += `<title>Kies ${formattedOuterLabel} Majeur</title>`;
        svg += `<path d="${outerPath}" fill="${outerFill}" stroke="${outerStroke}" stroke-width="${outerStrokeWidth}" class="cof-wedge-outer" />`;
        svg += `<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" font-size="${outerFontSize}" text-anchor="middle" dominant-baseline="central" class="cof-label ${isOuterActive ? 'active' : ''}">${formattedOuterLabel}</text>`;
        svg += `</g>`;

        const isInnerActive = (isMinorActive && item.minorRoot === selectedRoot);
        const innerPath = createRingWedgePath(cx, cy, midR, innerR, startRad, endRad);
        const sx = cx + innerLabelR * Math.cos(centerAngle);
        const sy = cy + innerLabelR * Math.sin(centerAngle);
        const formattedInnerLabel = formatAccidentalText(item.relMinor);
        const innerFontSize = formattedInnerLabel.length > 4 ? "7.4" : (formattedInnerLabel.length > 2 ? "8.6" : "11");
        const innerFill = isInnerActive ? "#047857" : "#0f172a";
        const innerStroke = isInnerActive ? "#6ee7b7" : "#1e293b";
        const innerStrokeWidth = isInnerActive ? "2.5" : "1.5";

        svg += `<g class="cof-segment ${isInnerActive ? 'active' : ''}" data-root="${item.minorRoot}" data-quality="m" role="button" aria-label="${formattedInnerLabel} Mineur">`;
        svg += `<title>Kies ${formattedInnerLabel} (Mineur)</title>`;
        svg += `<path d="${innerPath}" fill="${innerFill}" stroke="${innerStroke}" stroke-width="${innerStrokeWidth}" class="cof-wedge-inner" />`;
        svg += `<text x="${sx.toFixed(2)}" y="${sy.toFixed(2)}" font-size="${innerFontSize}" text-anchor="middle" dominant-baseline="central" class="cof-sub ${isInnerActive ? 'active' : ''}">${formattedInnerLabel}</text>`;
        svg += `</g>`;
    });

    const centerChordName = formatChordName(selectedRoot, selectedQuality);
    const modeLabel = isMinorActive ? "MINEUR" : "MAJEUR";
    const centerFontSizeClean = centerChordName.length > 5 ? "14" : (centerChordName.length > 3 ? "17" : "20");

    svg += `<circle cx="${cx}" cy="${cy}" r="${innerR - 2}" fill="#030712" stroke="#34d399" stroke-width="2.5" />`;
    svg += `<text x="${cx}" y="${cy - 14}" fill="#94a3b8" font-size="8" font-weight="700" letter-spacing="0.06em" text-anchor="middle">${modeLabel}</text>`;
    svg += `<text x="${cx}" y="${cy + 6}" fill="#34d399" font-size="${centerFontSizeClean}" font-weight="800" text-anchor="middle">${centerChordName}</text>`;

    svg += `</svg>`;
    container.innerHTML = svg;
}

function handleCircleClick(event) {
    const segment = event.target.closest(".cof-segment");
    if (!segment) return;

    const rootVal = parseInt(segment.getAttribute("data-root"), 10);
    const targetQuality = segment.getAttribute("data-quality");
    if (Number.isNaN(rootVal) || !targetQuality) return;

    currentRoot = rootVal;
    if (targetQuality === "maj" && ROMAN_TYPE[currentQuality]?.minor) {
        currentQuality = "maj";
    } else if (targetQuality === "m" && !ROMAN_TYPE[currentQuality]?.minor) {
        currentQuality = CANON.guitar.m ? "m" : targetQuality;
    }

    syncAndCalculate();
}

function calculateVariants() {
    const requestedRoot = currentRoot;
    const quality = currentQuality;
    const maxAllowedFret = parseInt(document.getElementById("maxFretSelect").value, 10);
    const grid = document.getElementById("resultsGrid");

    if (!grid || Number.isNaN(requestedRoot)) return;

    grid.innerHTML = "";
    const chordDisplayName = formatChordName(requestedRoot, quality);

    const qualityData = CANON.guitar[quality];
    if (!qualityData || typeof qualityData !== "object") {
        grid.innerHTML = `<p class="empty-message">Geen basisvormen geregistreerd voor ${chordDisplayName}</p>`;
        return;
    }

    const seenSignatures = new Set();
    const variants = [];

    function addTransposedVariants(entries, sourceKind) {
        entries.forEach(({ tableRoot, frets }, idx) => {
            const shifts = (typeof tableRoot === "number" && !Number.isNaN(tableRoot))
                ? [((requestedRoot - tableRoot + 12) % 12), ((requestedRoot - tableRoot + 12) % 12) + 12]
                : [0];

            shifts.forEach((totalShift) => {
                const transposedFrets = frets.map(f => (f === -1 ? -1 : f + totalShift));
                const playedFrets = transposedFrets.filter(f => f > 0);
                const lowestFret = playedFrets.length > 0 ? Math.min(...playedFrets) : 0;
                const highestFret = playedFrets.length > 0 ? Math.max(...playedFrets) : 0;

                if (highestFret <= maxAllowedFret) {
                    const signature = transposedFrets.join(",");
                    if (!seenSignatures.has(signature)) {
                        seenSignatures.add(signature);
                        variants.push({
                            tableRoot: typeof tableRoot === "number" ? tableRoot : null,
                            sourceKind,
                            shapeIndex: entries.length > 1 ? idx + 1 : null,
                            lowestFret,
                            frets: transposedFrets
                        });
                    }
                }
            });
        });
    }

    const extraShapes = normalizeShapes(qualityData.shapes);
    addTransposedVariants(extraShapes, "shape");

    for (const [keyStr, rawEntry] of Object.entries(qualityData)) {
        if (keyStr === "shapes") continue;
        const tableRoot = parseInt(keyStr, 10);
        if (Number.isNaN(tableRoot)) continue;

        const shapesList = normalizeShapes(rawEntry, tableRoot);
        if (shapesList.length === 0) continue;

        addTransposedVariants(shapesList, "root");
    }

    if (variants.length === 0) {
        const hasAnyShapes = Object.entries(qualityData).some(([, entry]) => normalizeShapes(entry).length > 0);
        const msg = hasAnyShapes
            ? `0 speelbare posities gevonden voor ${chordDisplayName} binnen fret ${maxAllowedFret}`
            : `Geen basisvormen geregistreerd voor ${chordDisplayName}`;
        grid.innerHTML = `<p class="empty-message">${msg}</p>`;
        return;
    }

    variants.sort((a, b) => a.lowestFret - b.lowestFret);

    const fragment = document.createDocumentFragment();
    variants.forEach(variant => {
        fragment.appendChild(createChordCard(chordDisplayName, variant, requestedRoot, quality));
    });
    grid.appendChild(fragment);
}

function escapeHtmlAttr(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function createChordCard(chordDisplayName, variant, requestedRoot, quality) {
    const shapeSuffix = variant.shapeIndex ? ` #${variant.shapeIndex}` : "";
    const rootLabel = variant.tableRoot !== null ? getChordNoteDisplayName(variant.tableRoot, quality) : "?";
    const shapeTitle = variant.sourceKind === "shape"
        ? (variant.tableRoot !== null ? `Shape (${rootLabel}-basis)${shapeSuffix}` : `Losse greep${shapeSuffix}`)
        : `${rootLabel}-vorm${shapeSuffix}`;

    const validation = validateChordAgainstRomanType(variant.frets, requestedRoot, quality);
    const card = document.createElement("article");
    card.className = validation.isValid ? "card" : "card card-warning";

    const svg = generateSVG(variant.frets, requestedRoot, quality);
    const fretLabel = variant.lowestFret === 0 ? "Open" : `Fret ${variant.lowestFret}`;
    const badgeClass = variant.lowestFret >= 7 ? "fret-badge high" : "fret-badge";

    const warningDetail = validation.warnings.join(" • ");
    const warningHtml = validation.isValid
        ? ""
        : `<div class="chord-warning-badge" title="${escapeHtmlAttr(warningDetail)}" role="status" aria-label="Waarschuwing: ${escapeHtmlAttr(warningDetail)}">
               <span class="warning-triangle" aria-hidden="true">&#9888;</span>
               <span class="warning-text">${escapeHtmlAttr(warningDetail)}</span>
           </div>`;

    card.innerHTML = `
        <div class="card-header">
            <span class="card-title">${shapeTitle}</span>
            <span class="${badgeClass}">${fretLabel}</span>
        </div>
        <div class="card-body">
            <div class="chord-name">${chordDisplayName}</div>
            <div class="frets-text">[ ${variant.frets.map(f => (f === -1 ? "x" : f)).join(" ")} ]</div>
            <div class="svg-wrapper">${svg}</div>
            ${warningHtml}
        </div>
    `;
    return card;
}

function detectBarre(frets, minActiveFret) {
    const indicesOnFret = [];
    frets.forEach((f, idx) => {
        if (f === minActiveFret) indicesOnFret.push(idx);
    });

    if (indicesOnFret.length < 2) return null;

    const startString = indicesOnFret[0];
    const endString = indicesOnFret[indicesOnFret.length - 1];
    if (endString <= startString) return null;

    for (let s = startString; s <= endString; s++) {
        if (frets[s] < minActiveFret) return null;
    }

    return { fret: minActiveFret, startString, endString };
}

function generateSVG(frets, requestedRoot, quality = currentQuality) {
    const activeFrets = frets.filter(f => f > 0);
    const minActiveFret = activeFrets.length > 0 ? Math.min(...activeFrets) : 1;
    const maxActiveFret = activeFrets.length > 0 ? Math.max(...activeFrets) : 4;

    const displayStartFret = maxActiveFret > 4 ? minActiveFret : 1;
    const numFretsToShow = Math.max(4, maxActiveFret - displayStartFret + 1);

    const svgWidth = 130;
    const svgHeight = 155;
    const startX = 28;
    const startY = 28;
    const stringSpacing = 16;
    const fretSpacing = 22;

    let svg = `<svg viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">`;

    if (displayStartFret === 1) {
        svg += `<line x1="${startX}" y1="${startY}" x2="${startX + 5 * stringSpacing}" y2="${startY}" stroke="#94a3b8" stroke-width="4" />`;
    } else {
        svg += `<text x="${startX - 6}" y="${startY + 15}" fill="#fbbf24" font-size="10" font-family="monospace" font-weight="bold" text-anchor="end">${displayStartFret}fr</text>`;
        svg += `<line x1="${startX}" y1="${startY}" x2="${startX + 5 * stringSpacing}" y2="${startY}" stroke="#64748b" stroke-width="2" />`;
    }

    for (let f = 1; f <= numFretsToShow; f++) {
        const y = startY + f * fretSpacing;
        svg += `<line x1="${startX}" y1="${y}" x2="${startX + 5 * stringSpacing}" y2="${y}" stroke="#475569" stroke-width="1" />`;
    }

    for (let s = 0; s < 6; s++) {
        const x = startX + s * stringSpacing;
        svg += `<line x1="${x}" y1="${startY}" x2="${x}" y2="${startY + numFretsToShow * fretSpacing}" stroke="#64748b" stroke-width="1.5" />`;
    }

    STRING_LABELS.forEach((label, s) => {
        const x = startX + s * stringSpacing;
        svg += `<text x="${x}" y="${startY + numFretsToShow * fretSpacing + 14}" fill="#94a3b8" font-size="9" font-family="sans-serif" text-anchor="middle">${label}</text>`;
    });

    const barre = activeFrets.length > 0 ? detectBarre(frets, minActiveFret) : null;
    if (barre) {
        const fretLoc = barre.fret - displayStartFret + 1;
        const cy = startY + (fretLoc - 0.5) * fretSpacing;
        const x1 = startX + barre.startString * stringSpacing;
        const x2 = startX + barre.endString * stringSpacing;
        const barHeight = 11;

        svg += `<rect x="${x1 - 5.5}" y="${cy - barHeight / 2}" width="${(x2 - x1) + 11}" height="${barHeight}" rx="${barHeight / 2}" fill="#64748b" fill-opacity="0.32" stroke="#94a3b8" stroke-width="1.2" />`;
    }

    const showNoteNames = diagramLabelMode === "notes";

    frets.forEach((fret, stringIdx) => {
        const cx = startX + stringIdx * stringSpacing;

        if (fret === -1) {
            svg += `<text x="${cx}" y="${startY - 7}" fill="#64748b" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">×</text>`;
            return;
        }

        const notePitch = (OPEN_STRING_PITCHES[stringIdx] + fret) % 12;
        const toneRole = getChordToneRole(notePitch, requestedRoot, quality);
        const isRoot = toneRole.key === "root";
        const noteName = getChordNoteDisplayName(notePitch, quality);

        const centerText = showNoteNames
            ? noteName
            : (isRoot ? "R" : toneRole.intervalText);

        if (fret === 0) {
            const openCy = startY - 11;
            if (isRoot) {
                svg += `<circle cx="${cx}" cy="${openCy}" r="7.2" fill="none" stroke="${toneRole.ringStroke}" stroke-width="1.5" />`;
                svg += `<circle cx="${cx}" cy="${openCy}" r="5" fill="${toneRole.fill}" />`;
                const fontSize = centerText.length > 1 ? "5.6" : "6.5";
                svg += `<text x="${cx}" y="${openCy + 2.2}" fill="${toneRole.textColor}" font-size="${fontSize}" font-family="sans-serif" font-weight="800" text-anchor="middle">${centerText}</text>`;
            } else {
                svg += `<circle cx="${cx}" cy="${openCy}" r="5.5" fill="none" stroke="${toneRole.fill}" stroke-width="1.8" />`;
                if (centerText) {
                    const labelSize = centerText.length > 2 ? "4.9" : (centerText.length > 1 ? "5.4" : "6.2");
                    svg += `<text x="${cx}" y="${openCy + 2.1}" fill="${toneRole.fill}" font-size="${labelSize}" font-family="sans-serif" font-weight="800" text-anchor="middle">${centerText}</text>`;
                }
            }
            return;
        }

        const fretLoc = fret - displayStartFret + 1;
        const cy = startY + (fretLoc - 0.5) * fretSpacing;

        if (isRoot) {
            svg += `<circle cx="${cx}" cy="${cy}" r="8.4" fill="none" stroke="${toneRole.ringStroke}" stroke-width="1.6" />`;
            svg += `<circle cx="${cx}" cy="${cy}" r="6" fill="${toneRole.fill}" />`;
            const fontSize = centerText.length > 1 ? "6.2" : "7.2";
            svg += `<text x="${cx}" y="${cy + 2.3}" fill="${toneRole.textColor}" font-size="${fontSize}" font-family="sans-serif" font-weight="800" text-anchor="middle">${centerText}</text>`;
        } else {
            svg += `<circle cx="${cx}" cy="${cy}" r="6.2" fill="${toneRole.fill}" />`;
            if (centerText) {
                const fontSize = centerText.length > 2 ? "5.4" : (centerText.length > 1 ? "6" : "6.8");
                svg += `<text x="${cx}" y="${cy + 2.3}" fill="${toneRole.textColor}" font-size="${fontSize}" font-family="sans-serif" font-weight="800" text-anchor="middle">${centerText}</text>`;
            }
        }
    });

    svg += `</svg>`;
    return svg;
}

function initDiagramDisplaySwitch() {
    const switchInput = document.getElementById("diagramLabelSwitch");
    const optIntervals = document.getElementById("switchOptIntervals");
    const optNotes = document.getElementById("switchOptNotes");
    if (!switchInput) return;

    const updateSwitchUI = () => {
        diagramLabelMode = switchInput.checked ? "notes" : "intervals";
        if (optIntervals) optIntervals.classList.toggle("active", !switchInput.checked);
        if (optNotes) optNotes.classList.toggle("active", switchInput.checked);
    };

    updateSwitchUI();
    switchInput.addEventListener("change", () => {
        updateSwitchUI();
        calculateVariants();
    });
}

function syncAndCalculate() {
    renderQualityPills();
    renderCircleOfFifths(currentRoot, currentQuality);
    calculateVariants();
}

document.addEventListener("DOMContentLoaded", () => {
    renderQualityPills();
    initDiagramDisplaySwitch();

    const circleContainer = document.getElementById("circleOfFifthsContainer");
    const maxFretSelect = document.getElementById("maxFretSelect");

    if (circleContainer) circleContainer.addEventListener("click", handleCircleClick);
    if (maxFretSelect) maxFretSelect.addEventListener("change", calculateVariants);

    syncAndCalculate();
    initPWA();
});

function initPWA() {
    let deferredPrompt = null;
    const installBtn = document.getElementById("installAppBtn");
    const installModal = document.getElementById("pwaInstallModal");
    const closeModalBtn = document.getElementById("closePwaModalBtn");

    const STORAGE_INSTALLED_KEY = "gitaarakkoorden_pwa_installed";

    const isInstalledOrStandalone = () => {
        const isLaunchedFromHomescreen = new URLSearchParams(window.location.search).get("pwa") === "1";

        if (isLaunchedFromHomescreen) {
            try {
                localStorage.setItem(STORAGE_INSTALLED_KEY, "true");
            } catch (e) {}
            return true;
        }

        try {
            if (localStorage.getItem(STORAGE_INSTALLED_KEY) === "true") return true;
        } catch (e) {}

        return (
            window.matchMedia("(display-mode: standalone)").matches ||
            window.matchMedia("(display-mode: minimal-ui)").matches ||
            window.matchMedia("(display-mode: fullscreen)").matches ||
            window.navigator.standalone === true ||
            document.referrer.startsWith("android-app://")
        );
    };

    const updateInstallButtonVisibility = () => {
        if (!installBtn) return;
        installBtn.style.display = isInstalledOrStandalone() ? "none" : "inline-flex";
    };

    updateInstallButtonVisibility();
    if (window.matchMedia) {
        ["standalone", "minimal-ui", "fullscreen"].forEach((mode) => {
            const query = window.matchMedia(`(display-mode: ${mode})`);
            if (query.addEventListener) {
                query.addEventListener("change", updateInstallButtonVisibility);
            } else if (query.addListener) {
                query.addListener(updateInstallButtonVisibility);
            }
        });
    }

    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        deferredPrompt = event;
        if (installBtn && !isInstalledOrStandalone()) {
            installBtn.style.display = "inline-flex";
            installBtn.textContent = "⬇ Installeer App Nu";
        }
    });

    if (installBtn) {
        installBtn.addEventListener("click", async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const choiceResult = await deferredPrompt.userChoice;
                if (choiceResult && choiceResult.outcome === "accepted") {
                    try {
                        localStorage.setItem(STORAGE_INSTALLED_KEY, "true");
                    } catch (e) {}
                    installBtn.style.display = "none";
                }
                deferredPrompt = null;
            } else if (installModal) {
                installModal.classList.add("open");
            }
        });
    }

    if (closeModalBtn && installModal) {
        closeModalBtn.addEventListener("click", () => installModal.classList.remove("open"));
        installModal.addEventListener("click", (e) => {
            if (e.target === installModal) installModal.classList.remove("open");
        });
    }

    window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        try {
            localStorage.setItem(STORAGE_INSTALLED_KEY, "true");
        } catch (e) {}
        if (installBtn) installBtn.style.display = "none";
    });

    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
        const swCode = `
            const CACHE_NAME = "canon-guitar-pwa-v18";
            const ASSETS = [
                "./",
                "./styles.css",
                "./app.js",
                "./manifest.json",
                "./icon-192.png",
                "./icon-512.png"
            ];
            self.addEventListener("install", (event) => {
                event.waitUntil(
                    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
                );
            });
            self.addEventListener("activate", (event) => {
                event.waitUntil(
                    caches.keys().then((keys) =>
                        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
                    ).then(() => self.clients.claim())
                );
            });
            self.addEventListener("fetch", (event) => {
                if (event.request.method !== "GET") return;
                event.respondWith(
                    caches.match(event.request).then((cached) => {
                        const networkFetch = fetch(event.request).then((response) => {
                            if (response && response.status === 200) {
                                const clone = response.clone();
                                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                            }
                            return response;
                        }).catch(() => cached);
                        return cached || networkFetch;
                    })
                );
            });
        `;
        try {
            const swBlob = new Blob([swCode], { type: "application/javascript" });
            const swUrl = URL.createObjectURL(swBlob);
            navigator.serviceWorker.register(swUrl).catch(() => {});
        } catch (err) {
            console.warn("Service Worker registratie overgeslagen:", err);
        }
    }
}