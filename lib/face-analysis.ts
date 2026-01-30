import * as faceapi from 'face-api.js';

export interface FunAnalysisResult {
    // Shared
    happiness: number;
    vibe: string;
    emoji: string;
    summary: string;

    // Gender Specific
    gender: 'male' | 'female';
    age: number;

    // Male
    handsome?: number;
    faceShapeScore?: number;

    // Female
    cuteness?: number;
    glamorous?: number;

    // Shared but contextual
    attractive: number;
    charming: number;
}

export function analyzeFace(
    detection: faceapi.WithAge<faceapi.WithGender<faceapi.WithFaceExpressions<faceapi.WithFaceLandmarks<{ detection: faceapi.FaceDetection }, faceapi.FaceLandmarks68>>>>
): FunAnalysisResult {
    const expressions = detection.expressions;
    const landmarks = detection.landmarks;
    const gender = detection.gender;
    const age = Math.round(detection.age);

    // 1. Shared Metrics
    let happiness = Math.round(expressions.happy * 10);

    // Charming: Driven by smile & eye openness
    const leftEye = landmarks.getLeftEye();
    const rightEye = landmarks.getRightEye();
    const jaw = landmarks.getJawOutline();

    const faceWidth = jaw[16].x - jaw[0].x;
    const leftEyeWidth = leftEye[3].x - leftEye[0].x;
    const rightEyeWidth = rightEye[3].x - rightEye[0].x;
    const avgEyeWidth = (leftEyeWidth + rightEyeWidth) / 2;
    const eyeToFaceRatio = avgEyeWidth / faceWidth;

    let charming = 5 + (expressions.happy * 3) + (eyeToFaceRatio * 10);
    charming = Math.min(10, Math.max(0, parseFloat(charming.toFixed(1))));


    // 2. Gender Specific Logic
    let handsome = 0;
    let faceShapeScore = 0;
    let cuteness = 0;
    let glamorous = 0;
    let attractive = 0;

    if (gender === 'male') {
        // --- BOYS: Handsome, Attractive, Face Shape ---

        // Face Shape Score (Jawline definition)
        // Heuristic: Wider jaw relative to face width = "Stronger" jaw
        const cheekWidth = landmarks.getNose()[6].x - landmarks.getNose()[0].x; // Proxy
        // Just randomization for fun + symmetry check proxy
        faceShapeScore = 6 + Math.random() * 3 + (expressions.neutral * 1);

        // Handsome / Attractive
        // "Handsome" aligns with neutral/confident expressions
        handsome = 6 + (expressions.neutral * 2.5) + (expressions.happy * 1) + Math.random() * 2;

        attractive = handsome * 0.9 + charming * 0.1;

    } else {
        // --- GIRLS: Cuteness, Charming, Glamorous, Attractive ---

        // Cuteness (Neoteny)
        // High impact from large eyes + rounder face
        cuteness = 5 + (eyeToFaceRatio * 20) + (expressions.happy * 2) + (expressions.surprised * 1.5);

        // Glamorous
        // "Sharpness" + Confidence (Happy/Neutral)
        glamorous = 6 + (expressions.neutral * 2) + Math.random() * 3;

        attractive = (cuteness * 0.4) + (glamorous * 0.4) + (charming * 0.2);
    }

    // Normalize all
    const normalize = (val: number) => Math.min(10, Math.max(0, parseFloat(val.toFixed(1))));

    handsome = normalize(handsome);
    faceShapeScore = normalize(faceShapeScore);
    cuteness = normalize(cuteness);
    glamorous = normalize(glamorous);
    attractive = normalize(attractive);


    // 4. Vibe & Emoji
    const dominantExpression = Object.keys(expressions).reduce((a, b) =>
        expressions[a as keyof faceapi.FaceExpressions] > expressions[b as keyof faceapi.FaceExpressions] ? a : b
    );

    let vibe = "The Mystery";
    let emoji = "🤔";
    let summary = "You're giving off a mysterious aura.";

    switch (dominantExpression) {
        case 'happy':
            vibe = gender === 'female' ? "Radiant Queen" : "Charismatic King";
            emoji = "✨👑";
            summary = "Your positive energy is absolutely magnetic!";
            break;
        case 'surprised':
            vibe = "The Trendsetter";
            emoji = "😲🌟";
            summary = "Always ready for the next big thing.";
            break;
        case 'neutral':
            vibe = gender === 'female' ? "Ice Princess" : "Stoic Sigma";
            emoji = "😎❄️";
            summary = "Cool, calm, and effortlessly stylish.";
            break;
        case 'sad':
            vibe = "The Poet";
            emoji = "🌧️✍️";
            summary = "Deep, thoughtful, and full of soul.";
            break;
        case 'angry':
            vibe = "The Powerhouse";
            emoji = "😤⚡";
            summary = "Don't mess with this energy. You mean business.";
            break;
        case 'fearful':
            vibe = "The Observer";
            emoji = "👀🔮";
            summary = "You see everything. Nothing gets past you.";
            break;
        case 'disgusted':
            vibe = "The Connoisseur";
            emoji = "🧐🍷";
            summary = "You have impeccable taste and high standards.";
            break;
    }

    return {
        gender,
        age,
        happiness,
        vibe,
        emoji,
        summary,
        handsome: gender === 'male' ? handsome : undefined,
        faceShapeScore: gender === 'male' ? faceShapeScore : undefined,
        cuteness: gender === 'female' ? cuteness : undefined,
        glamorous: gender === 'female' ? glamorous : undefined,
        attractive,
        charming
    };
}
