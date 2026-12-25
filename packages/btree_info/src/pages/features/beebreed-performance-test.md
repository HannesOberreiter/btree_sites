---
title: 'Performance Test Export for BeeBreed'
description: 'Queen breeding with b.tree: a breeding mode with the BeeBreed ratings, harvest sections, and a CSV export of the performance test values per queen for the BeeBreed data import.'
layout: '../../layouts/IndexLayout.astro'
faq: true
lang: 'en'
---

Breeders who test their queens in [BeeBreed](https://beebreed.eu) enter the performance test values of each queen once a year: honey yield, temper, calm on comb, swarming, spring development and colony strength. These values are already in the checkups and harvests of the hive records. Typing them again into BeeBreed takes time and causes errors.

With the breeding mode, b.tree collects these values per queen and test year and creates a CSV file for the BeeBreed data import.

## How it works

- **Breeding mode:** An admin of the company selects BeeBreed in the [breeding mode settings](https://app.btree.at/setting/breeding). All members then see the five breeding ratings in the checkup form: temper, calm on comb, swarm, colony strength and spring development. The rating scale is 1 (worst) to 4 (best). The personal field settings of the members return when the mode is off.
- **Queen code:** The queen name is the BeeBreed queen code, for example `DE-44-101-1-2025` (country, association, breeder, number, birth year). The queen form shows a warning when a name has a different format.
- **Harvest sections:** Each harvest type goes into one harvest section: early harvest (`TEIL1`), summer harvest (`TEIL2`), late harvest (`TEIL3`) or stores (`VORRAT`). The amount counts as kg. `GESAMT` is the sum of the four sections.
- **Values per queen:** The [performance test page](https://app.btree.at/performance-test) lists the queens of one birth year that were in a hive in the test year. By default these are the queens in their first test year (born in the year before the test year). Select the second test year or all birth years in the field "Birth year". A search field filters by queen, hive and apiary. A checkup or harvest counts for the queen that was in the hive on that day, also when the queen changed hives. Only done checkups and harvests count. The ratings are the mean of the year. For swarm, the lowest value counts, because 1 is the worst value.
- **Preview with warnings:** Each queen row shows a short warning when the name is not a queen code, when the queen is in a later test year, when the queen has no ratings, when a rating is above 4, when the queen was not in a hive for the full year, or when a harvest type has no section. The full text shows on hover.
- **CSV for BeeBreed:** Select the queens and download the CSV. Upload the file in BeeBreed. The file contains only the columns with data.

## Current limits

The BeeBreed support is basic for now. It covers the yearly values of a test year and nothing more:

- **Queens must exist in BeeBreed:** The file only changes queens that are already in BeeBreed. Create each queen with its pedigree and mating data in BeeBreed before the upload. b.tree does not send pedigree, mating type or stand numbers.
- **Empty values delete:** BeeBreed deletes a stored value when the cell in the file is empty. The preview warns when a column has values for some selected queens only, so that you can remove the other queens from the file.
- **Further test years:** Queens in a later test year show with the birth year of the second test year or with all birth years. They are not selected for the file. BeeBreed accepts further test years only at the highest expertise level.
- **Stores are an estimate, without feed deduction:** Enter the honey stores that stay in the colony after the last harvest as a harvest of a type in the section stores, as an estimated amount in kg. `GESAMT` includes the stores, so a colony that keeps more honey does not score lower than a colony that you harvest completely. b.tree does not subtract feed. Subtract the feed of the test period yourself.
- **No hive card import:** b.tree does not export single inspections, varroa counts or winter hardiness.
- **No other breeding systems:** Only BeeBreed is supported. BeeData of Biene Österreich is not.

Tell us what you need next. We plan the next steps with the feedback of breeders.

## Screenshots

The breeding mode with the BeeBreed rules and the harvest sections:

<div class="shots">

![Breeding mode settings with BeeBreed selected and the harvest types in the harvest sections](../../images/features/breeding-setting-en-desktop.png)

</div>

The performance test of one test year: honey yield per section and the mean ratings of each queen. The queen without a valid queen code is not selected for the file:

<div class="shots">

![Performance test table with queens, harvest sections and breeding ratings](../../images/features/performance-test-en-desktop.png)

</div>

## Documentation

- [BeeBreed](https://beebreed.eu): breeding value estimation and data import
- [All features](/features/)

## Frequently asked questions

### Does b.tree upload the data to BeeBreed?

No. b.tree creates the CSV file, and you upload it in BeeBreed. BeeBreed has no API yet.

### Can I correct values and upload the file again?

Yes. BeeBreed overwrites the values of the queen and test year. A second upload does not create duplicates.

### Which queens are in the export?

The queens of the selected birth year that were in a hive in the test year. By default, the list shows the queens in their first test year. Queens in a later test year show with the birth year of the second test year or with all birth years. They have a note and are not selected for the file. Select them only if they are in a further performance test. Queens whose name is not a valid queen code are in the preview, but they are not selected for the file.

### Can I keep queens outside the breeding programme in the same company?

Yes. The warning in the queen form does not block saving. Do not select these queens for the file.

### Do I need Premium for the breeding mode?

No. The breeding mode and the performance test export are part of the free Basic plan. Basic is limited to 5 hives and 2 apiaries. See [Price](/price/).
