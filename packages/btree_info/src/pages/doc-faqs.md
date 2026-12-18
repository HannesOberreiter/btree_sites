---
title: 'FAQs'
description: 'Answers to common questions about b.tree: app stores, offline use, NFC and QR scanner, speech recognition, Premium membership, data storage, and account deletion.'
layout: '../layouts/IndexLayout.astro'
faq: true
lang: 'en'
---

### I cannot find the app in the Apple iOS App Store or Google Play Store

The b.tree beekeeping application is a pure web solution and can be installed as a PWA ([wikipedia.org/wiki/Progressive_Web_App](https://en.wikipedia.org/wiki/Progressive_Web_App)). The best way to use the app is to download the PWA onto your device (Firefox does not support this function currently). In addition, we are present on the Google Play Store and iOS App Store, but it is more or less the same as the PWA. You have to test yourself which one works better for you.

#### Installation PWA

- Chrome Computer & Android
  - Tutorial Video: [b.tree - Tutorial - Install on Android and iOS (PWA) - English](https://www.btree.tv/watch/pwa/)
  - Text description: [support.google.com/chrome/answer/9658361](https://support.google.com/chrome/answer/9658361)
- Apple iOS
  - Tutorial Video: [b.tree - Tutorial - Install on Android and iOS (PWA) - English](https://www.btree.tv/watch/pwa/)
  - Text description: [pcmag.com/how-to/how-to-use-progressive-web-apps](https://www.pcmag.com/how-to/how-to-use-progressive-web-apps)

#### Mobile store links

- [Android Play Store](https://play.google.com/store/apps/details?id=com.bnative)
- [iOS App Store](https://apps.apple.com/app/id1115267587)

### Task is not visible in table

One reason could be the first movement date for the hive. The system uses the information of the hive movements to make the connection between beehives and apiaries. If you create a task before the first date of movement, it will not show in the task table. To fix this problem, you need to change the movement date before the date of the task or set the date of the task after the movement date.

### My feeding, treatment ... types are not available in the selection dropdown

Our system is built to maximize individual settings. You can define your own types in the options [/setting/option](https://app.btree.at/setting/option/checkup_types). The order of the selection menu is alphabetical, and the favourite type will always be the first. If you don't need a type anymore, you can set the modus to inactive. Careful: if you delete a type which you previously used, statistics and table values may be wrong or missing.

### How does the app book stock from tasks?

Give the task type a stock use in the options [/setting/option](https://app.btree.at/setting/option/feed_types), for example 0.79 kg sugar for 1 l of 3:2 sugar water. Feed, treatment, harvest and checkup types can have a stock use. When you save a done task, b.tree books one stock movement for each hive. A task that is not done books nothing. In the task form, tap the warehouse icon in the type field to see the booking or to turn it off for this task. A change of the amount, type or date of the task also changes its stock movement. The **Source** column of the stock movement table shows the task that booked a movement. When you edit a booked movement by hand, it is no longer linked to its task. See [Stock booked from tasks](/doc-first-steps/#stock-booked-from-tasks).

### I'm missing a field for my checkups

You can activate various fields for your tasks in the options [/setting/field](https://app.btree.at/setting/field). If you are still missing a field, you can write us an email with your suggestion. We keep a user wish list and if enough users want a feature, we will try to implement it. But we try to minimize the number of fields we offer, as we think that information which is not important in statistics can also be simply written in the note field.

### Speech recognition is not working

> **Deprecation Notice:** Speech recognition will be deprecated and removed in a future update.

The speech recognition is dependent on the available web API and so far only works in Google Chrome and Microsoft Edge browsers; it also needs an active internet connection. The speech recognition is only active if you click on the button; ongoing listening is currently not feasible.

You can find the current browser support at the following link: [caniuse.com/mdn-api_speechrecognitionevent](https://caniuse.com/mdn-api_speechrecognitionevent)

### NFC is not working

As with the speech recognition, the NFC is limited by browser support. You will get a warning if you try to activate NFC if your browser does not support it.

On an iPhone, use the b.tree app from the App Store. The app reads and writes NFC tags. Safari and the other browsers on iOS do not support NFC, and iPads have no NFC.

You can find the current browser support at the following link: [caniuse.com/webnfc](https://caniuse.com/webnfc)

As an alternative, you can use any NFC app on Google Play Store or iOS App Store and simply write the links on it. At least Android should read NFCs without any open app if you activate the option. The NFC tags themselves you can buy in most online tech stores and should not be too expensive.

### How to use NFC or the QR scanner

Both NFC and QR code scanner are meant to help you work faster in the field. The simplest function is a redirect to the page you save to the NFC tag or QR code. More advanced is the usage of the hive URL. If you save, for example, the URL of a specific hive on the tag, e.g. `https://app.btree.at/detail/hive/[hive_id]`, and are on a page with a hive dropdown, e.g. the Quicktool or when creating a new movement, the scanner will automatically select the scanned hive in the dropdown. As a real example, you go to your apiary "A" and load twenty hives on your trailer to move them to your apiary "B". After loading you open the b.tree app, select new movement [/new/movement](https://app.btree.at/new/movement), select the apiary "B" you want to move to and then scan your twenty hives on your trailer with the NFC tag or with the QR code.

In the b.tree app on an iPhone, iOS shows a scan window. The window stays open for 60 seconds, so you can scan many hives in a row.

#### Export NFC

Video explanation: [b.tree - Tutorial - NFC Tags - English](https://www.btree.tv/watch/nfc/)

You can write NFCs with a third-party tool or use the integrated "share" button. You find it in the footer of the app and it will show the current URL. If you click on it, a dialog will open which allows you to write onto an NFC tag.

#### Export QR code

Video explanation: [b.tree - Tutorial - QR Codes - English](https://www.btree.tv/watch/qr-code/)

On the hive table [/table/hive](https://app.btree.at/table/hive) you select the hives you want a QR code for. Then you click on the dropdown button and select "Print QR". A dialog will open and QR codes for each selected hive will be generated. With an additional button you can open a separate window for printing. Alternatively, you can use a third-party QR code generation tool and simply generate QR codes based on the URLs.

### Premium membership

On the [/premium](https://app.btree.at/premium) page, you can pay to extend your premium membership. If you buy premium access, your account gets 365 days of premium time added. If you already got credit in premium time, the new time will be added to your currently running premium days, otherwise the current day will be used. If you run out of premium days, you can still use the application, but you cannot use the premium features and are again inside the apiary and hive limit. This way we hope to give you a fair system without monthly or yearly automatic payment and you keep the full control when you want to pay. If the time is not added immediately after payment, please try to log out and log in to the app again. If this does not help, feel free to contact us at office📧btree.at

### Is there an offline version?

No, b.tree only works with an internet connection. There is no offline version planned so far.

### Where is my data saved and can I save it locally?

The server is located in Germany and all data is saved in an online storage database. Encrypted backups are stored with Bunny.net in Frankfurt, Germany. You can download a copy of your data in CSV format [/setting/company](https://app.btree.at/setting/company). We encourage you to download a copy at least yearly for safekeeping. On the table views, it is also possible to export the data in CSV format.

### How do I delete my account and remove all my data?

If you are one of many users in a beekeeping operation, you can delete your profile and user data in the profile settings [/setting/profile](https://app.btree.at/setting/profile). If you are the only user in the beekeeping operation, all the data of the operation, e.g. colonies, apiary location, will also be deleted. If you only want to delete one of your operations, you can delete it in the company settings [/setting/company](https://app.btree.at/setting/company). This is only possible if you are the last user in this company. In the main database backup the data will be removed after 60 days (auto deletion of backups older than 60 days). Possible invoices or mail conversations with \*@btree.at will be deleted after 7 years. If you write me an email to delete your account, please present some proof that the account belongs to you (e.g. company name).

### The hive count statistic is wrong

The main reasons why your count may be off are if you use group hives, as they do not have historical data. Therefore, the group hive count is only visible in the apiary count and always reflects the current value. Another reason why your count may be off is that if you delete a hive, it won't show up in the statistics. This is true for all statistics; therefore, you should set your hive inactive if it is lost or you sold it, and do not delete it, as all connected data will also be removed!

### About the numbers visible in the navigation

The numbers for tasks and to-dos indicate the count of tasks still open / not completed. For apiary, hive and queen, the numbers represent the respective count. For hive, the number includes possible group hives. The numbers are updated when the app loads, then every 30 minutes, and when you click "Refresh Data". New entries can therefore take up to 30 minutes to show in the numbers.

### Tutorial video

On [b.tree Tutorials](https://www.btree.tv/) you can find a collection of tutorial videos on different topics.

### Can I sign in with Google or Apple?

Yes, in addition to the standard email and password login, b.tree supports sign-in with Google and Apple. You can use these options on the login page [/visitor/login](https://app.btree.at/visitor/login). If you sign in with a social provider for the first time using an email address already registered with b.tree, the accounts will be linked automatically.

### What is WizBee?

WizBee is your personal AI beekeeping assistant, powered by Mistral AI. It is available exclusively for premium members at [/wizbee](https://app.btree.at/wizbee). You can ask beekeeping questions in plain language, and WizBee can also work with your own records: create and update feedings, treatments, harvests, checkups, todos and stock, show statistics, and check the apiary weather. You can type or use voice input. Monthly usage is tracked and a budget applies to keep the service fair for all premium users.

### What is the temperature / GTS feature?

Premium members benefit from automatic weather data. When filling in a checkup, the temperature field is pre-filled with data for the apiary location. Each apiary also has a beekeeping weather forecast with flight weather for bees, frost and heat warnings, and official weather alerts. Additionally, the apiary map can display a weather overlay. The **Grünlandtemperatursumme (GTS)** — a growing-season heat sum used in central European beekeeping to estimate colony development and optimal treatment windows — is available to all users per apiary.
