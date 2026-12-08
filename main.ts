import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT = `MILO LOCK: orange tabby, amber eyes, red scarf, seed 42, same reference frame every scene. Template: "Milo the orange tabby [action], rainy street, warm lantern glow, cinematic 24fps, seed 42." Sound: rain loop -18dB plus lantern hum 120Hz, same mix all scenes. Workflow: 1) lock reference frame, 2) storyboard 5 beats, 3) generate per beat, 4) check cat proportions frame to frame, 5) voice plus captions, 6) final grade. Tools: Seedance 2.5, ElevenLabs, CapCut. Scenes: 1) rainy street, Milo finds lantern, 2) lantern lights, rain softens, 3) Milo follows the glow, 4) lantern hums, Milo purrs, 5) glow fades, Milo keeps the lantern.`;

// Entry gate: the kit requires the entry text to be 1–1000 characters.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 1000;

if (ENTRY_TEXT.length < MIN_ENTRY_CHARS || ENTRY_TEXT.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry length ${ENTRY_TEXT.length} is outside the ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} character gate`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
// Write the entry with no trailing newline: the gate counts exact characters,
// so the file must contain the entry text and nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
