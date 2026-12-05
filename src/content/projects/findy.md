---
title: Findy
order: 5
kind: Accessibility · iOS
summary: Helps visually impaired people find their belongings. Photograph an item and say where it is; later, ask by voice and point the camera until the app confirms it.
problem: People with visual impairments rely heavily on memory to know where things are, and memory fades, especially with age.
role: QA. Along the way I learned machine learning, especially Apple's Vision framework, and connected the team with the community we designed for.
team: Team project · on TestFlight
approach: Hybrid matching. Online, Gemini 2.5 Flash compares the saved and live photos. Offline, it falls back to Apple Vision (classification, OCR, feature-print distance) plus Apple's on-device language model.
stack: [Swift, SwiftUI, Apple Vision, Apple Foundation Models, Speech, App Intents, VoiceOver]
chip: TestFlight beta
result: Core flow designed from interviews with 3 legally blind members of PERTUNI (Indonesian Blind Union), Denpasar.
links:
  - { label: TestFlight, url: "https://testflight.apple.com/join/zCyh19AG" }
imageAlt: "Findy poster: app icon, the tagline \"Remembers where you put your things, and helps you find them again, by voice\", and three iPhone screens."
phoneGallery: true
gallery:
  - { src: /images/projects/findy/01-home.jpg, alt: "Home screen with two large buttons, Find Items and Add Items, and a link to the item list." }
  - { src: /images/projects/findy/02-add-listening.jpg, alt: "Add Item asks by voice: What item are you adding? while listening." }
  - { src: /images/projects/findy/03-add-camera.jpg, alt: "Add Item camera view pointed at a notebook on a table, with Take Photo and Rename buttons." }
  - { src: /images/projects/findy/04-add-caption.jpg, alt: "The captured photo with an automatic description of the scene, and Retake and Save buttons." }
  - { src: /images/projects/findy/05-add-saved.jpg, alt: "Confirmation screen: Saved Book." }
  - { src: /images/projects/findy/06-find-listening.jpg, alt: "Find Item asks by voice: What item are you looking for? while listening." }
  - { src: /images/projects/findy/07-find-result.jpg, alt: "Find result for Book, showing the saved photo and description, with an Open camera button." }
  - { src: /images/projects/findy/08-find-check.jpg, alt: "Camera view asking the user to point at the item and tap Check." }
  - { src: /images/projects/findy/09-find-confirmed.jpg, alt: "Green banner confirming: That's your Book!, with the saved description read back." }
  - { src: /images/projects/findy/10-item-list.jpg, alt: "List of saved items: Book, Candies, Permen and Water bottle." }
---

## Problem

Findy helps people remember where they last put their belongings. You photograph an item and say where it is ("in the left drawer of my desk"). Later, you ask for it by voice or through Siri, point the camera around, and the app confirms when it sees the item and reads the saved location back to you.

We built it for people who are visually impaired. Because they can't rely on sight, they depend heavily on memory to know where things are and how a space is laid out. The project was also how we learned to build for people who are often overlooked, and to practise empathy in human-centred design.

## What I did

- **Shaped the solution from user research.** I synthesised interviews with 3 legally blind members of PERTUNI (Indonesian Blind Union), Denpasar branch, into the idea and the core flow: photo, say the location, find it later.
- **Connected the team with the community.** I was the bridge to PERTUNI, which gave us access to the people we were designing for.
- **QA.** I tested the whole app, documented bugs and revisions, and kept communication between the designer and each programmer clear and moving.
- **Learning ML.** The project was where I learned machine learning hands-on, especially Apple's Vision framework (image classification, OCR and feature prints), and I helped decide which models to use.
- **UX design.** I helped design VoiceOver-first flows, spoken feedback and simple screens so the app can actually be used without sight.

## How matching works

The team built a hybrid pipeline that tries the cloud first and falls back to on-device processing, so the app still works offline.

- **Online:** the saved reference photo and the live camera frame go to Gemini 2.5 Flash (via OpenRouter). It judges whether they show the same specific item by colour, brand text, shape and marks, and returns a short reason.
- **Offline:** three on-device signals must all pass:
  1. Apple's on-device language model checks the item is present, using Vision classification labels and OCR text from the frame.
  2. The feature-print distance between center-cropped versions of the saved photo and the live frame is small enough.
  3. If the saved photo had readable text, the OCR text overlaps.

  Otherwise the app reports "close" or "miss". The thresholds (found at a distance of 0.9 or less, close at 1.2 or less) were tuned by hand from real device readings.

Other parts: SwiftData for on-device storage, the Speech framework for voice input, App Intents for Siri ("Find my ___ in Findy"), and English and Indonesian localisation.

## What's next

- **Test with more visually impaired users.** We haven't tested with enough people yet, and more sessions are the only way to keep fixing the UX.
- **Better noise handling.** Speech recognition picks up too much background noise.

## What I learned

- Implementing VoiceOver and accessibility in an iOS app, and designing for people with visual impairment.
- Applying human-centred design to real users instead of assumed ones, and how hard (and important) it is to run a good testing session.
- How Core ML and Apple's Vision framework work in practice, and how to integrate a model through an API.
- Resolving conflict inside a team when members strongly disagreed about implementation.
