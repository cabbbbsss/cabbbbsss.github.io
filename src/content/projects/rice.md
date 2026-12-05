---
title: Rice Plant Pest & Disease Detection
short: Rice plant detection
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
imageAlt: "Rice Plant Pest & Disease Detection poster: the tagline \"Spots four rice pests and diseases in a photo, so attacks can be caught early\", the Streamlit app's results table, and a photo with bacterial leaf blight detections."
video: /images/projects/rice/demo.mp4
gallery:
  - { src: /images/projects/rice/upload.jpg, alt: "The Streamlit app's start screen: upload a rice plant photo, set the confidence threshold and choose whether to show bounding boxes." }
  - { src: /images/projects/rice/threshold.jpg, alt: "The confidence threshold slider, with an explanation of what low and high values do and a recommended range of 0.4 to 0.6." }
  - { src: /images/projects/rice/results.jpg, alt: "Detection results: the uploaded photo with bounding boxes and a table of six bacterial leaf blight detections, from 88.19% down to 26.31% confidence, with a download button." }
  - { src: /images/projects/rice/leaf-folder.jpg, alt: "Annotated result: a rice leaf folded by a leaf folder larva, outlined in a green box labelled Rice Leaf Folder." }
  - { src: /images/projects/rice/bacterial-leaf-blight.jpg, alt: "Annotated result: rice leaves with bacterial leaf blight outlined in green boxes, labelled with class and confidence." }
  - { src: /images/projects/rice/blast.jpg, alt: "Annotated result: diamond-shaped blast lesions on rice leaves, each outlined in a green box labelled Blast with a confidence between 26% and 69%." }
  - { src: /images/projects/rice/stem-borer.jpg, alt: "Annotated result: yellowing rice stems damaged by stem borer in a field in Tolinggula, Gorontalo, outlined in green boxes labelled Stem Borer, 79.67% confidence." }
---

## Problem

Pest and disease attacks on rice are easier to manage when they're caught early. This app lets a farmer, agricultural extension worker or researcher upload a photo of a rice plant and see which pest or disease is detected, with a confidence score.

## Data

The training data combines field documentation from the **Food Crops and Horticulture Protection Center (BPTPH)**, under the Gorontalo Provincial Agriculture Office, with **public Roboflow data**.

The model detects four classes:

- Leaffolder
- Bacterial leaf blight
- Blast
- Stem borer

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
