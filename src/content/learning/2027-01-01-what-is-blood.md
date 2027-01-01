---
title: what is blood?
date: 2026-12-31
description: cool new programming language
tags:
  - computer science
draft: false
---
i was on youtube and saw a short about a new language called “blood”

![image.png](/images/image-1.png)

strange name aside, the premise of the language seemed interesting and i wanted to learn more about it (and decided to document my findings)

its a compiled and memory safe systems programming language made by the team behind opencode (32.6k github stars in 9 days 👀). its similar to rust in many ways, but its primary goal is to make feedback loops very fast in order to become the de facto language for ai coding agents to program in

*how are they approaching this?*

for one, blood has no garbage collector or lifetime annotations. it tracks borrowed references automatically to prevent use-after-free bugs, but does so without requiring explicit lifetime syntax like rust

functions also explicitly declare side effects, and the toolchain includes built-in testing that shrinks property tests until the smallest bug-causing change is identified, making it very fast and efficient to catch edge cases

commands like “blood map” and “blood show” let an ai agent discover symbols, interfaces, and callers directly from the compiler instead of having to burn tokens grep-ing through massive files or codebases

incremental checks are made very easy through fine-grained dependency tracking; “blood check” is able to verify a one-line change in a multi-million-line codebase in &lt;0.2 seconds. additionally, “blood test” dynamically skips tests unaffected by code changes, making testing and iterating extremely fast

the blood cli has everything all-in-one as well to allow seamless native compatibility, including builds, linting, testing, benchmarking, package management, user interfaces, webassembly, and sqlite/postgresql (and these integrations have outperformed some of their non-blood counterparts)

cool fact: blood’s compiler itself is written in blood, which shows that its not just a concept and can already handle large real-world codebases

so overall the language seems very cool, but its still in pre-alpha and syntax/standard library arent set yet, so the language isn’t ready for production use

and the ownership checker and cryptography are also not fully robust yet, with known gaps that allow unsafe programs to compile

so its worse than rust for now, but i think the idea of optimizing a language for ai agent use is a major development in swe, since we’re already seeing how languages with stricter rules, such as rust, do well with ai coding agents and result in generally cleaner and less “ai slop”-esque code

i want to try this out once its built out some more since, like rust, i really like the mission and hope the project is successful - ai adoption is increasing quickly in the swe industry, and this seems like it can have a huge impact for the better