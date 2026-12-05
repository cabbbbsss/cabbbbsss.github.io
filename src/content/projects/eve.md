---
title: EVE
order: 3
featured: true
kind: On-device LLM · iOS
summary: An adaptive reminder app for iPhone that runs Apple's on-device language model. I was responsible for the quality and reliability of the model's output.
problem: Fixed-time reminders fail people who struggle to remember to do things later, especially for small items like keys, a charger or medication.
role: AI Engineer. Prompt and instruction review, temperature tuning, RAG evaluation, hallucination checks and the tech report.
team: Team of 5 · Apple Developer Academy · RevenueCat Shipaton 2026 · on TestFlight
approach: Apple Foundation Models with guided generation, per-task temperature settings, keyword-triggered retrieval over a 26-fact corpus, and code-level checks on output.
stack: [Swift, SwiftUI, SwiftData, Apple Foundation Models, Natural Language, EventKit, Core Location]
chip: on-device LLM
result: "Evaluation showed embedding-based retrieval attaching unrelated advice, e.g. meeting tips on a Sleep event. The team replaced it with deterministic keyword triggers."
links:
  - { label: GitHub, url: "https://github.com/cabbbbsss/EVE" }
  - { label: Promo video (1:56), url: "https://youtu.be/P_hUGhMIXto" }
  - { label: Tech report, url: "https://github.com/cabbbbsss/EVE/blob/main/Tech%20Report%20-%20Eve.md" }
imageAlt: "EVE on iPhone: a Today screen listing timed reminders grouped into morning and evening, a calendar day view, and the EVE Plus subscription screen."
video: /images/projects/eve/demo.mp4
phoneGallery: true
gallery:
  - { src: /images/projects/eve/01-learned-routine.jpg, alt: "Onboarding: EVE has learned your routine, after connecting to and reading the calendar, learning routines and preparing a few questions." }
  - { src: /images/projects/eve/02-follow-up-question.jpg, alt: "A follow-up question to refine reminders: Do you participate in any other team-building activities outside of work? with Yes and No buttons." }
  - { src: /images/projects/eve/03-insights.jpg, alt: "Insight screen: three things EVE learned from the calendar, such as consistently scheduling meetings at specific times." }
  - { src: /images/projects/eve/04-today-reminder.jpg, alt: "Today screen with EVE's reminder: Prepare your template for the 13:00 meeting." }
---

## Problem

Fixed-time, repeating reminders fail the people who need them most. If you struggle with prospective memory (remembering to do something *later*), a 6:00 PM alarm becomes noise you swipe away. This hits people with ADHD or executive dysfunction hardest, and it is worst for small, easily forgotten items: keys, earphones, a charger, medication.

EVE learns a routine from the user's calendar and the places they go, waits for the moment that fits, and nudges them then. It also learns from one-tap feedback: *Done*, *Too Early*, *Too Late*.

## Why on-device only

The brief was to stress-test Apple's frameworks, not to serve a market. We started out assuming Core ML sat under every AI app. We then tested Apple's **Foundation Models** framework through a few throwaway experiments (Lakon, an AI itinerary planner, and a Gemini captioning app). We found the model is strong at reasoning over personal schedules and weak at subjective or creative output. EVE came out of those findings.

We deliberately used **no third-party model or cloud AI**, so everything we learned would be about Apple's on-device model (about 3B parameters, 4,096-token context window) and not about someone else's API. I wanted to find out where that model works, where it breaks, and how far prompt design and engineering can close the gap.

![EVE screen flow: welcome, permissions, AI learning, onboarding questions, then the home page leading to settings, insights and history.](/images/projects/eve-user-flow.svg)

## What I did

### Prompt and instruction review

I checked every prompt and system instruction against real model output. Scenario testing showed the model skipping specifics such as room numbers and combining multiple items poorly. I tightened the instructions with absolute rules ("NEVER invent locations or items", "ONE sentence, max 18 words") and field-level `@Guide` constraints aimed at those gaps.

### Temperature tuning

I found that every call was running at the framework default, because no `GenerationOptions` had ever been passed. I set three tiers by task:

| Task | Temperature |
|---|---|
| Picking from a fixed set (place icons) | Greedy |
| Factual extraction (prep lists, beliefs) | 0.3 |
| User-facing prose (reminders, onboarding questions) | 0.5 |

What triggered this: a notification written at conversational temperature leaked into the belief field, where it was stored as a "learned" fact at 100% confidence. I fixed it by splitting extraction into its own low-temperature call.

### RAG vs no-RAG evaluation

I tested the prep-list feature with and without retrieval over a 26-fact knowledge corpus. Retrieval is an EVE Plus feature, so the comparison runs the same event on a free account and a Plus account.

The first, embedding-based retrieval failed. It scored unrelated pairs about the same as related ones and attached meeting advice to a *Sleep* event. Based on this, the team switched to explicit keyword (lexical) triggers, which are deterministic and testable.

### Hallucination checks

I checked outputs for invented details: wrong actions, made-up locations, and reminders naming things that weren't in the context. I traced the causes to three layers: prompt quality, thin or ambiguous context, and noisy input data.

These findings fed the team's code-level safeguards. Prep items that name something absent from their source context are dropped, and calendar text is marked as data, not instructions.

### Tech report

I wrote the project's [tech report](https://github.com/cabbbbsss/EVE/blob/main/Tech%20Report%20-%20Eve.md): the exploration log, the ideas we dropped, the limits we hit, and the reasoning behind the final architecture.

## Stack

Swift, SwiftUI and SwiftData (long-term memory, because the model is stateless). Apple Foundation Models (`@Generable` / `@Guide` guided generation, `LanguageModelSession`, `GenerationOptions`). Natural Language for language detection, to keep unsupported languages out of prompts. EventKit, Core Location + MapKit and UserNotifications. RevenueCat for the EVE Plus paywall. Xcode 26, iOS 26.2+.

## Limitations

- The on-device model hallucinates often.
- Language support is narrow, and the model is weak at subjective "vibe" requests, creative generation, complex reasoning and maths.
- The model is stateless, so all memory has to be stored and re-supplied by the app within a 4,096-token budget.

## What I learned

- **Reliability comes from three layers working together:** precise prompts, good context and code that checks the output. A prompt instruction is a request, not a guarantee.
- **Prompt engineering is the main lever for quality.** Short, imperative, rule-based instructions and tight output schemas helped more than longer prose did.
- **Temperature needs to be set per task.** The default was wrong for every task we had.
- **RAG helps only when retrieval is precise.** Loose semantic matching made output worse than no retrieval, and simple keyword triggers worked better at this scale.
- **The framework end to end:** guided generation, availability handling, streaming, prewarming and managing a 4,096-token budget.
