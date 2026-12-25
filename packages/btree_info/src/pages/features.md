---
title: 'Features'
seoTitle: 'b.tree | Beekeeping Management Software Features'
description: 'Features of b.tree beekeeping management software: tabular hive records, apiary management, inspections, treatments, feedings, harvests, wax cycle traceability, queen rearing, statistics, exports, WizBee AI helper, and AI agent API.'
layout: '../layouts/MainLayout.astro'
lang: 'en'
---

b.tree is a beekeeping management tool for people who need more than a simple hive note app. It is built around structured, tabular data so beekeepers can keep an overview even with many apiaries, colonies, years of inspections, treatments, feedings, harvests, queens, and tasks.

A key principle: **your data stays available to you**. Important records can be exported, reused for your own statistics, archived, or processed outside b.tree.

### Apiary and colony management

Create apiaries, manage colonies, move hives between locations, assign queens, and keep the history of each colony visible. b.tree helps you document real beekeeping work across sites, teams, and seasons.

### Digital hive records

Use b.tree as a digital hive record system for inspections, observations, actions, treatments, feedings, harvests, and notes. Records are structured so you can compare colonies and find older information quickly.

[More about digital hive records](/features/hive-records/)

### Tags

Add your own tags, for example "swarm", "sold" or "breeding line A", to apiaries, hives, queens, feedings, treatments and checkups. Tags sit next to the note as coloured labels, show in the tables and on the hive and apiary pages, and let you filter the hive, queen and task tables. You decide for each tag which records it applies to.

[How tags work](/doc-first-steps/#tags)

### Tabular data for large operations

Many parts of b.tree use tables because tables are still the fastest way to work with many records. You can scan, sort, filter, and compare hive data without losing context. This is useful for professional beekeepers, organic beekeepers, and migratory operations with many colonies.

### Export your data

b.tree is designed so your beekeeping data is not locked away. Data can be exported as CSV for spreadsheets, archives, reporting, or custom analysis. Premium users can also use API access and calendar exports for deeper integrations.

### Treatments, feedings, harvests, and inspections

Track the most important beekeeping events in one place. Document varroa treatments, feed amounts, honey harvests, checkups, and follow-up tasks. This creates a reliable history for each hive and apiary.

### Stock booked from your tasks

Give a feed, treatment, harvest or checkup type a stock use, for example 0.79 kg sugar for 1 l of 3:2 sugar water. Each done task then books its stock movement for each hive, and the [stock](https://app.btree.at/table/charge-stock) stays up to date without a second entry. In the task form, a warehouse icon shows the stock that the save books and turns red when the stock goes below zero. You can turn off the booking for one task. The stock movement table shows the task and the hive that booked each movement.

[How stock booking from tasks works](/doc-first-steps/#stock-booked-from-tasks)

### Wax cycle and lot traceability

The [wax cycle](https://app.btree.at/table/wax) keeps wax records separate from general inventory. Track own wax, purchases, processing, contract processing, use, and sales across individual lots. Inputs and outputs can be connected many-to-many, processing losses are calculated automatically, and optional source colonies preserve origin information. Product summaries, document references, and CSV export support traceable records for organic and professional operations.

[More about records for organic beekeeping](/features/organic-beekeeping/)

### Tasks, calendar, and iCal

Plan upcoming work with tasks and calendar entries. Premium users can subscribe to calendar data through iCal and see important beekeeping work in their phone or desktop calendar.

### Queen rearing and breeding workflows

Create queen rearing methods, plan breeding series, assign queens to colonies, and keep queen-related dates visible in the calendar. b.tree supports structured queen documentation instead of scattered paper notes.

The breeding mode for BeeBreed adds the breeding ratings to the checkups and exports the performance test values of each queen as a CSV file for the BeeBreed data import.

[More about the BeeBreed performance test export](/features/beebreed-performance-test/)

### Statistics and comparison

Use responsive statistics to compare harvests, feedings, treatments, varroa data, queen data, and colony performance. Structured records become a data advantage for future decisions.

Video explanation: [b.tree - Tutorial - Statistics (Premium) - English](https://www.btree.tv/watch/statistics/)

### NFC tag scanning on Android and iPhone

NFC tag scanning can speed up work at the apiary by linking physical hives to their digital records. This feature is available on Android devices with browser support for Web NFC, and on iPhones in the b.tree app from the App Store.

### Multi-user cloud access

b.tree runs in the cloud and supports multiple users. Teams can work on one shared database from different devices without manual syncing.

### Beekeeping weather forecast for Premium users

Each apiary has a weather forecast for its location: the current weather, the next 48 hours by the hour, and 8 days ahead. b.tree marks the hours and days with flight weather for bees (12 °C or more, low rain probability, little wind, and daylight). It also shows frost and heat warnings and official weather alerts. The forecast loads through the b.tree server, so your browser does not connect to a third-party weather service.

### WizBee AI helper for Premium users

[WizBee](https://www.wiz-bee.com/) is the small AI helper for b.tree Premium users. You can record tasks and notes with plain text or voice-style messages instead of filling every field manually. WizBee can also help analyse your beekeeping data and answer questions about your own records.

For this service, b.tree uses Mistral AI from Europe. The focus is European data sovereignty, privacy, and data protection instead of sending beekeeping data to random third-party tools.

### AI agent API

The [Agent API and remote MCP server](/doc-agent/#mcp) let AI assistants such as Claude, ChatGPT, VS Code, or other LLM agents help with data entry, hive management, feeding plans, and statistics. MCP connects through secure OAuth without copying an API key.
