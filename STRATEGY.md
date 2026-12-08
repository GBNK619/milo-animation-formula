# Strategy

## Why a lock, not a prompt

AI animation of a recurring character fails in the same place every time: the
cat drifts. Its proportions change, its markings shift, its colours wander
from scene to scene, and the audience notices before the story lands. So this
entry is built as a lock first and a prompt second. The design tokens for the
character — species and coat, eye colour, signature accessory, and the numeric
seed — are fixed once and reused identically in every scene, and the same
reference frame is the anchor for all of them. A single reusable template
carries those tokens into each beat, so no scene can quietly invent a
different cat.

## Sound as a second lock

Visual consistency alone is not enough, because a scene change can still feel
like a different video when the audio resets. The entry therefore pins the
soundscape with the same discipline: a rain loop at a fixed level and a
lantern hum at a fixed frequency, mixed identically across every scene. Voice
direction and ambience stay on the same mix, so the rainy street sounds like
one continuous place rather than five separately generated clips.

## A workflow you can actually follow

The judge is an animation director, so vague advice is worthless. The entry
gives a short numbered workflow that starts with locking the reference frame,
moves through storyboarding a small set of beats, generates per beat, and then
— the step most formulas skip — checks the cat's proportions frame to frame
before voice, captions, and the final grade. The tool chain is named, not
implied: one generator, one voice tool, one editor, so a reader can pick up
the formula and run it without guessing what to use.

## Scene-by-scene, not scene-agnostic

A formula that only describes the setup never proves it works. This entry
applies itself to the story beat by beat — discovery, the lantern lighting,
following the glow, the hum and the purr, and the quiet ending where the glow
fades but the lantern stays. Each beat is one short clause, because the
formula's job is to show the lock holding across the whole arc, not to retell
the story at length.

## Length discipline

The whole formula sits well inside the 1000-character gate. That is deliberate:
every clause earns its place by locking something (character, sound, process,
or story), and nothing is decorative. A shorter, denser formula is easier to
copy into a generator, easier to audit against the gate, and harder to drift
from — which is exactly what a scene lock is for.
