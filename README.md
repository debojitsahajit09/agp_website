# Aryabhata Ganit Pathshala website

The website of আর্যভট্ট গণিত পাঠশালা, রাজবাড়ী. Plain HTML, CSS and JavaScript. No build step and no packages.

## কী কোথায় বদলাবেন

| কী | কোথায় |
|---|---|
| Event, কমিটি, উপদেষ্টা, বাণী, ক্লাসের তারিখ | `data.js` |
| কমিটি ও উপদেষ্টার একক ছবি | `images/people/` |
| Facebook-এর তৈরি photo card | `images/cards/` |
| Design ও পৃষ্ঠার লেখা | `index.html` |

ছবির file-এর নাম হবে নামের ছোট হাতের ইংরেজি রূপ, যেমন `nadid-hossain-ador.jpg`। পুরো তালিকা `images/people/photo-names.txt`-এ আছে। ঠিক নামে ছবি রাখলে নিজে থেকেই বসে যাবে।

## Deploy on Vercel

Import this repository, choose the framework preset **Other**, leave the build command and output directory empty, and deploy. Every later push to `main` updates the site.

Fonts: STIX Two Text, Source Sans 3 and Tiro Bangla, all under the SIL Open Font License 1.1.

## শুক্রবারের ক্লাসের নোট যোগ করা

1. PDF ফাইলটি `notes/` ফোল্ডারে রাখুন, যেমন `notes/physics-8-january.pdf`।
2. `data.js`-এ `classHelp`-এর ভেতর বিষয়টি খুঁজে `notes: []`-এ একটি লাইন দিন:

   `["Notes, 8 January", "notes/physics-8-january.pdf", "Motion in a straight line"]`

নোটটি Resources পেজে ওই বিষয়ের সবার ওপরে দেখাবে।

## উপদেষ্টাদের বাণী

Advisors পেজে এখন ক্লাবের নিজের কথা (`about`) দেখায়। স্যারের বাণী পেলে `data.js`-এ তাঁর `message`-এ লিখে `approved: true` করে দিন, তাহলে বাণী আর নাম দেখাবে।

## Event posters

1. Save the poster as a JPG in `images/posters/`, for example `roboverse-2027.jpg` (4:5 shape looks best).
2. In `data.js`, find the event and add `poster: "roboverse-2027",` (the file name without `.jpg`).

The poster then shows on the Events page. An event whose date has passed moves to "Past events" by itself.
