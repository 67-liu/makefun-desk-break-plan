import { writeFileSync, mkdirSync } from 'fs';

// Task 4: Seven-Day Desk-Break Plan
// FIXED: Remove empty lines between days (999->985), clarify breathing notation

mkdirSync('output', { recursive: true });

const plan = `7-Day Desk Reset (<=5 min/day, no gear. Move gently; stop if anything hurts.)
Mon 10:00 Neck/Shoulders: Chin tucks 6x (3s hold); ear-to-shoulder tilt 15s/side x2; slow shoulder rolls 8x back; 4s-in/6s-out breath 4x.
Tue 13:30 Eyes/Wrists: Look 6m away 20s x2; slow blinks 10x; wrist circles 8x/way; gentle finger-back stretch 15s/side; shake hands 15s.
Wed 15:00 Posture: Stand behind chair, clasp hands behind back, open chest 20s x2; squeeze shoulder blades 8x (3s); march in place 45s.
Thu 10:30 Back/Hips: Seated cat-cow (arch/round gently) 8x; seated twist holding chair back 15s/side; ankle-on-knee lean 20s/side.
Fri 14:30 Legs/Reset: Seated knee lifts 8x/side; ankle circles 8x/way; hold desk for 12 calf raises; box breath (4s in/hold/out/hold) 4x.
Sat 11:00 Upper Flow: Reach overhead 15s; side lean 15s/side; chin-down half-circles 4x/way; palm over closed eyes 20s.
Sun 16:00 Full Unwind: Shoulder shrug-drop 6x; seated twist 15s/side; look far 20s; 4s-in/6s-out breaths 6x.`;

writeFileSync('output/entry.txt', plan, { encoding: 'utf8', flag: 'w' });

console.log(`Entry created: ${plan.length} characters (safe margin: ${1000 - plan.length} chars)`);
