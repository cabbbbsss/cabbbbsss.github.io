---
title: VisBound
order: 1
featured: true
kind: Computer vision · macOS
summary: Real-time recognition of physical trading cards on a tabletop, running on-device in a Mac app that coaches new Riftbound players.
problem: New players of Riftbound, a trading card game, need to know why a play is or isn't allowed while playing with real paper cards.
role: ML Engineer. I built the card-detection model, from dataset to Core ML export and integration.
team: Team project
approach: Fine-tuned YOLO11n on a custom tabletop dataset, exported it to Core ML, and integrated it into the app's frame-by-frame tracking pipeline.
stack: [Python, YOLO11n (Ultralytics), Roboflow, Google Colab T4, Core ML, Swift]
chip: test mAP50 0.971
result: "Test set (38 unseen images): precision 0.952 · recall 0.936 · mAP50 0.971 · mAP50-95 0.816"
links:
  - { label: Team repository, url: "https://github.com/juanSunitsuga/CH5-WarBuddies" }
imageAlt: "VisBound poster: the VisBound app icon (a red panda), the tagline \"Watches real Riftbound cards on the table and explains every play to new players\", and two app windows tracking cards on a tabletop."
video: /images/projects/visbound/demo.mp4
gallery:
  - { src: /images/projects/visbound/played-card.jpg, alt: "VisBound recognises that Traveling Merchant was just played and lists the rune cost still to pay." }
  - { src: /images/projects/visbound/illegal-move.jpg, alt: "VisBound flags an illegal move: Firestorm needs 1 matching power and the rune pool is empty." }
  - { src: /images/projects/visbound/disintegrate.jpg, alt: "VisBound tracking 18 cards across the board after Disintegrate is played." }
  - { src: /images/projects/visbound/full-board.jpg, alt: "Late in the game, VisBound tracks 20 cards across battlefield, base, runes and hand." }
---

## Problem

VisBound (the Riftbound Companion) helps new players learn *Riftbound*, the League of Legends trading card game, while they play with real paper cards. A webcam watches the table. The app recognises each card and tracks it as it moves between the hand, base and battlefield, so it can tell which play was just made. When a player asks why a play is or isn't allowed, it explains the rule in plain language, for example: *"That unit costs 2 Energy and you only have 1."*

It only gives advice and never changes the game. It runs entirely on the player's Mac and needs no account.

My part was the model that answers the first question every frame: *which cards are on the table, and where?*

## Data

| | Detail |
|---|---|
| Images (after augmentation) | 1,349 (1,245 train / 66 validation / 38 test) |
| Classes | 39 (38 Riftbound cards + 1 synthesis token card) |
| Content | Cards photographed in real tabletop settings at different angles, under different lighting and against different backgrounds |
| Augmentation | Random rotation (±15°), brightness (±15%), slight blur |
| Tooling | Labelled, stored and versioned in Roboflow |

I chose the augmentations to match how cards actually look on a table, not to maximise variety.

## Approach

**Model choice.** I used YOLO11n, the nano size of YOLO11, fine-tuned from pretrained weights. The app tracks every card's position frame by frame, so detection has to keep up with a live camera feed. A small, fast model mattered more than a larger, slower one.

**Training settings I picked by hand for this problem:**

- **Mirror flipping off.** A real card is never seen mirrored, so flipped training images would teach the model something that never happens.
- **Lower learning rate** for fine-tuning from pretrained weights.
- **Reduced colour and brightness augmentation in training,** because Roboflow had already applied brightness changes to the dataset.

Training ran in Google Colab on a T4 GPU.

## Evaluation

| Split | Precision | Recall | mAP50 | mAP50-95 |
|---|---|---|---|---|
| Validation | 0.941 | 0.930 | 0.971 | 0.828 |
| Test | 0.952 | 0.936 | 0.971 | 0.816 |

Test scores on images the model never saw in training are almost the same as the validation scores. That suggests the model generalises rather than memorising the training images. The test set is small (38 images), so these numbers are a sanity check, not a benchmark.

## Deployment

I exported the trained model to **Core ML**, with duplicate-box removal (NMS) built in and half-precision weights, and connected it to the app's detection and tracking pipeline. The main work was making the detector and tracker run together so the live view doesn't lag or stutter, without lowering the model's accuracy.

The Mac app itself (camera capture, game engine, rules explanations and card-text tagging with Apple's on-device Foundation Models) was built by the team in Swift as four local packages.

## Limitations

- **Coverage.** The model recognises 38 of the roughly 900 Riftbound cards. Supporting real decks needs far more classes. This is the problem I took on next in [FS-CIL](/projects/fscil/).
- **False positives.** The model still confuses some cards and sometimes reports a card that isn't there. The worst offenders are *Confront*, *Crackshot Corsair*, *Petty Officer*, *Incinerate* and *Faithful Manufactor*.

## What I learned

- Tuning hyperparameters for a small, specific dataset.
- Resuming training from a checkpoint instead of starting over.
- Fitting a detector into a real-time tracking pipeline, and trading off performance so live video stays smooth.
