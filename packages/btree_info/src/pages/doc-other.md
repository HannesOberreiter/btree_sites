---
title: Other
description: 'More b.tree features: keyboard shortcuts, Dropbox, calendar, quick search, breeding series, QR code scanner, speech recognition, multiple users, queen pedigree, and public maps.'
layout: '../layouts/IndexLayout.astro'
lang: 'en'
---

### Keyboard Shortcuts

- General
  - (h) Opens help window
  - (s) Activate speech recognition
- Calendar
  - (← left arrow) Previous month / week
  - (→ right arrow) Next month / week
- Tables
  - (← left arrow) Previous page
  - (→ right arrow) Next page
  - (↑ up arrow) First page
  - (↓ down arrow) Last page

### Change password

On the profile page tab credentials, you can change your password [/setting/profile/credentials](https://app.btree.at/setting/profile/credentials). For security reasons, you must also give your old password. On the user tab, you can change the language, profile settings and delete your account [/setting/profile/user](https://app.btree.at/setting/profile/user) (no recovery possible!).

### Discontinued File Manager

In our previous version 5.x.x it was possible to upload files onto our server. We stopped this service; your only current option is to use Dropbox as a third-party service, which can be connected to our beekeeping app.

### Dropbox

A video explanation is on b.tree Tutorials: [b.tree - Tutorial - Dropbox for Photos & Files - English](https://www.btree.tv/watch/dropbox/)

To add photos or files to tasks etc., you can add a Dropbox account [/setting/dropbox](https://app.btree.at/setting/dropbox). Dropbox is not free but offers an easy-to-use cloud service for file management. If the connection to your Dropbox account is authenticated, a special folder (b.tree - Beekeeping) will be generated inside your Dropbox account. The access to this folder will then be available for you and **all your users on the same beekeeping operation**. To remove the access, you can use the corresponding button on the setting page or visit [dropbox.com/account/connected_apps](https://www.dropbox.com/account/connected_apps).

After you have connected your Dropbox account, you can manage your files and folders on the settings page [/setting/dropbox](https://app.btree.at/setting/dropbox). To have access to the Dropbox folder or upload new images and files when creating new tasks, activate the link button in the field settings [/setting/field](https://app.btree.at/setting/field). On saving an image or file to your task, an ID will be saved with it and you can click on it to show the content in a small window.

### Calendar

On the main dashboard a calendar should give you a good overview of the current, past and future tasks [/](https://app.btree.at/). Here you can also move tasks via drag and drop if you quickly want to change a date or click on a task for more details. For queen breeding series you will get all steps listed according to the rearing method. In addition, ToDos are visible on the calendar, and you can create new ones by double-clicking on the same date.

If you got your own beehive scale connected to our API, the daily weight average will be shown on a separate calendar [/calendar_scale](https://app.btree.at/calendar_scale).

### Search / Quick Access

In the top menu bar, when you click on the magnifying glass icon, it is possible to quickly access individual hives or apiaries. You will be redirected to the respective detail overview of the apiary or hive, which is a good starting point if you are looking for quick information.

### Breeding series

Since breeding methods differ between beekeeping operations, b.tree offers the possibility to define them yourself. Creating these breeding methods [/setting/rearing](https://app.btree.at/setting/rearing) may take you some time and is explained in this video: [b.tree - Tutorial - Queen Rearing: Method & Series - English](https://www.btree.tv/watch/breeding/). Note that the waiting time for the breeding steps always refers to the time in hours to the previous step.

After the breeding methods have been defined, breeding series can easily be added using the following form: [/new/rearing](https://app.btree.at/new/rearing). These breeding series are also displayed in the calendar and can be subscribed to as iCal. Attention: Deleting breeding series or methods that have already been used will lead to irrevocable deletion and cannot be restored.

### QR Code Scanner

The QR code scanner lets you quickly scan hive or apiary QR codes to navigate directly to their detail pages. The scanner button is hidden by default and can be enabled per device in the local device settings [/setting/field/localSettings](https://app.btree.at/setting/field/localSettings).

### Speech Recognition

This feature is not working in all browsers; so far it works only with Chrome and Microsoft Edge. The speech recognition button is hidden by default and can be enabled per device in the local device settings [/setting/field/localSettings](https://app.btree.at/setting/field/localSettings). The speech recognition should help you to work faster and easier with the app. The following commands are integrated:

- dashboard, calendar: Redirect to starting page with calendar
- feed, feeding: Redirect to Quicktool with feed as task selected
- treatment: Redirect to Quicktool with treatment as task selected
- harvest: Redirect to Quicktool with harvest as task selected
- checkup: Redirect to Quicktool with checkup as task selected
- Name of apiary or hive: Redirect to apiary or hive detail overview page

### Multiple Users / Beekeepers

If you want to add another user to your beekeeping operation, visit the company settings page [/setting/company](https://app.btree.at/setting/company). You can add new users by their email address. If the address is not already registered with us, an account will be automatically generated and an email will be sent to the new users with instructions to reset the password, as we don't send passwords by email.

A video explanation on companies and users is on b.tree Tutorials: [b.tree - Tutorial - Companies & Users - English](https://www.btree.tv/watch/business-user-management/)

For users, there are three ranks which can be changed by clicking on the rank icon. To remove users, click on the remove user icon.

- Admin: Can add, change and delete everything and add or remove users.
- User: Cannot delete hives, apiaries or change the API access and cannot change the users.
- Read-Only: This user can only look at the data, but cannot make any changes. This user also cannot use WizBee, pay for Premium, redeem a coupon or see the API settings, and sees only their own entry in the user list. The rank applies per company.

Hint: Premium membership is per company and not per user, i.e. you only need to pay premium once no matter how many users are active in your company.

### WizBee AI Assistant (Premium)

WizBee [/wizbee](https://app.btree.at/wizbee) is an AI-powered beekeeping assistant available to premium members. You can ask beekeeping questions in plain language, and WizBee can also work with your own records: create and update feedings, treatments, harvests, checkups, todos and stock, show statistics, and check the apiary weather. You can type or use voice input. Each query counts toward a monthly usage budget. Access WizBee from the main navigation menu. Users with the rank Read-Only cannot use WizBee.

Video explanation: [b.tree - Tutorial - WizBee AI Assistant (Premium) - English](https://www.btree.tv/watch/wizbee/)

### Helpers

Two small utility tools are available from the navigation:

- **Sugar Water Calculator** [/sugar_water_calculator](https://app.btree.at/sugar_water_calculator) — Enter a target volume and sugar concentration to get exact amounts of sugar and water needed for mixing feed.
- **Bee Lifecycle** [/lifecycle](https://app.btree.at/lifecycle) — Reference table showing development durations (egg, open brood, capped brood, adult) for worker, drone and queen bees. Useful when timing treatments or planning rearing steps.

### Queen Pedigree

When queens are linked via the "Mother" field, b.tree builds a breeding lineage. You can view the full ancestry as a pedigree tree from the queen table [/table/queen](https://app.btree.at/table/queen) by clicking on a queen. This is particularly useful for queen breeders tracking genetic lines.

### Public Maps

The following maps are available publicly without login:

- **Vespa velutina (Asian hornet)** [/pub/vespa-velutina/map](https://app.btree.at/pub/vespa-velutina/map) — Crowdsourced sighting map of the Asian hornet, an invasive predator of honeybees.
- **Aethina tumida (Small hive beetle)** [/pub/aethina-tumida/map](https://app.btree.at/pub/aethina-tumida/map) — Sighting map for the small hive beetle.
- **American Foulbrood (Austria)** — Map of known AFB outbreak locations in Austria, accessible within the app for monitoring disease spread.

### Social Login

In addition to email and password, b.tree supports sign-in with **Google** and **Apple** accounts. Use the respective buttons on the login page [/visitor/login](https://app.btree.at/visitor/login). If your social provider email matches an existing b.tree account, the accounts are linked automatically.
