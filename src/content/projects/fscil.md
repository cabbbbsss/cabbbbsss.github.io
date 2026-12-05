---
title: FS-CIL for Card Detection
short: FS-CIL
order: 2
featured: true
kind: Research prototype · Continual learning
summary: Teaching a YOLO11n card detector five new classes from five images each, and measuring what that costs the classes it already knew.
problem: VisBound's detector covered 38 of about 900 cards, and retraining on all data for every new card doesn't scale.
role: ML Engineer. Method research, base and incremental training, evaluation and Core ML export. Everything except the Mac demo app.
team: Own research project
approach: Trained a 33-class base model, then compared strict few-shot class-incremental learning (only the 5 new class outputs train) against a replay variant that reuses base data.
stack: [Python, YOLO11n (Ultralytics), Roboflow, Google Colab T4, Core ML]
chip: new-class mAP50 0.859
result: "Strict variant: new classes reach mAP50 0.859 on 5 test images, while base classes stay at 0.968 because their outputs are frozen."
links:
  - { label: GitHub, url: "https://github.com/cabbbbsss/FSCIL-Method" }
  - { label: Full results, url: "https://github.com/cabbbbsss/FSCIL-Method/blob/main/docs/results.md" }
gallery:
  - { src: /images/projects/fscil/detector.jpg, alt: "The Riftbound Card Detector demo app running the FS-CIL model on a tabletop photo: yellow boxes for the 33 base classes, green boxes for the 5 new ones, each with a raw score." }
imageAlt: "FS-CIL poster: the tagline \"Teaches a card detector 5 new cards from 5 photos each, without forgetting the 33 it already knew\", the demo app's detections, and a chart of mAP50 0.968 for base classes and 0.859 for new classes."
---

## Problem

Teaching a detector a new class normally means retraining it on all the old data plus the new, which is slow and needs a lot of data. Fine-tuning on only the few new examples tends to make the model forget its old classes.

I ran into this on [VisBound](/projects/visbound/): its model recognised 38 of the roughly 900 Riftbound cards. I'd assumed every new card meant retraining from scratch, which wouldn't scale. That led me to **few-shot class-incremental learning (FS-CIL)**: learning new classes from a handful of examples while keeping the old ones.

I focused on the **Proving Ground decks** (Annie and Garen), which are designed for beginners. I kept YOLO because the cards have to be recognised in a real tabletop setting, not as clean scans.

## Data

| | Images | Notes |
|---|---|---|
| Base train / valid / test | 890 / 83 / 42 | 33 classes · 549 test instances |
| New-class train | 5 | 5 shots per class, every image contains all 5 new cards |
| New-class test | 5 | 25 instances |

The new classes are *Confront*, *Decisive Strike*, *Garen Commander*, *Garen Rugged* and *Petty Officer*. I took the photos and labelled them in Roboflow. New-class labels were remapped to ids 33–37 so a single 38-class model covers everything.

## Approach

I trained a new 33-class **base model**, then added the 5 new classes in one incremental session. I tried two variants and kept them deliberately separate:

| | Strict FS-CIL | Replay |
|---|---|---|
| Base images during the incremental step | None | Full base train set + 5 new images |
| What trains | Only the 5 new class outputs | Everything after the backbone (`freeze=11`) |
| Base class outputs | Copied from the base model and frozen | Re-learned from the replayed base data |
| Strict FS-CIL? | Yes | No |

In the strict variant, the detection head's 33 base rows are copied into a 38-class head and frozen; only the 5 new rows train. I verified in the notebook that only those outputs change.

## Training setup

| | Base | Replay | Strict |
|---|---|---|---|
| Init | `yolo11n.pt` | Base `best.pt` | Base `best.pt`, head expanded to 38 |
| Epochs | 300 (patience 50) | 30 (patience 15) | 1,700 (no validation) |
| Optimizer / lr0 | AdamW / 0.002 | AdamW / 0.001 | AdamW / 0.001, weight decay 0 |

**Why 1,700 epochs.** With only 5 images, one strict epoch is one optimizer step. My first strict run used 30 epochs and reached a new-class mAP50 of just 0.027. I matched the step count of the replay run instead, chosen by step parity and not by test results.

## Results

mAP50 / mAP50-95 on held-out test images:

| Model | Base test (42) | New-class test (5) | Combined test (47) |
|---|---|---|---|
| Base model (33 classes) | 0.968 / 0.813 | – | – |
| Strict FS-CIL | 0.968 / 0.813 | 0.859 / 0.728 | 0.804 / 0.675 |
| Replay | not measured | not measured | 0.820 / 0.691 |

- **Strict leaves the base classes exactly as they were**, by construction, because nothing in the base path trains.
- **The new-class outputs fire on base cards.** On the combined test, strict precision falls to 0.714 (recall 0.932). New-class AP drops sharply between the new-only and combined tests, e.g. *Garen Rugged* goes from 0.995 to 0.149 AP50. I haven't investigated the cause yet.
- **Replay vs strict** (0.820 vs 0.804 combined mAP50): the runs differ in more than data access, and the new-class test has 5 images, so I make no claim about which is better.

## Deployment

The model is exported to **Core ML** for a small SwiftUI demo app: pick a photo of cards, run the model through Vision and draw the boxes. The bundled model is the 38-class replay model. The demo is a research prototype and isn't distributed through an app store.

## Limitations

- Tiny test sets (5 new-class images) and single runs with no seeds or repeats, so there are no confidence intervals.
- Only one incremental session (5 classes).
- All images come from one photographer's setup; other cameras and lighting are untested.

## Next

- Try 10 and 15 shots per class against the 5-shot baseline, to find where extra images stop helping and keep labelling effort per card small.
- Repeated runs with different seeds, more incremental sessions, a small exemplar memory, and base-card negatives to reduce new-class false positives.

## What I learned

- Tuning hyperparameters when the data is only a few images.
- Continuing training from a previous checkpoint instead of starting over.
