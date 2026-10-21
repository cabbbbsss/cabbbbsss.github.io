---
title: Rice Pest & Disease Detection
short: Rice detection
order: 4
kind: Computer vision · Web app
summary: Detects four rice pests and diseases from an uploaded photo, served as a public Streamlit web app.
problem: Farmers and agricultural extension workers in Gorontalo need to identify pest and disease attacks on rice early.
role: Built the model and the web app.
team: Academic research project
approach: Trained a YOLOv11 detector on four classes and served it in Streamlit with an adjustable confidence threshold and downloadable annotated results.
stack: [Python, YOLOv11 (Ultralytics), Streamlit, OpenCV]
chip: mAP50 0.755
result: "Precision 0.834 · recall 0.691 · mAP50 0.755 · mAP50-95 0.457"
links:
  - { label: GitHub, url: "https://github.com/cabbbbsss/riceplant-pests-diseases-detection" }
  - { label: Live demo, url: "https://riceplant-pests-diseases-detection.streamlit.app/" }
imageAlt: The Streamlit app showing a rice plant photo with a detected pest or disease outlined by a bounding box and labelled with its class and confidence.
---

## Problem

Pest and disease attacks on rice are easier to manage when they're caught early. This app lets a farmer, agricultural extension worker or researcher upload a photo of a rice plant and see which pest or disease is detected, with a confidence score.

## Data

The training data combines field documentation from **BPTP Gorontalo** (Balai Perlindungan Tanaman Pertanian, the province's crop protection office) with **public Roboflow data**.

The model detects four classes:

- Leaffolder (*hama putih palsu*)
- Bacterial leaf blight (*hawar daun bakteri*)
- Blast
- Stem borer (*penggerek batang*)

## Model and results

I trained a YOLOv11 model on the four classes and tuned its hyperparameters.

| Precision | Recall | mAP50 | mAP50-95 |
|---|---|---|---|
| 0.834 | 0.691 | 0.755 | 0.457 |

## Application

The model is served in a **Streamlit** web app, deployed on Streamlit Community Cloud. Users can:

- upload an image,
- adjust the confidence threshold,
- show or hide bounding boxes,
- download the annotated result.

The public demo may take a moment to wake up if it hasn't been used recently.
