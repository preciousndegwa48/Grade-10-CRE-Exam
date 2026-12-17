# 📖 Grade 10 CRE - December Holiday Assessment

**Set by Precious Ndegwa**

A complete online exam system where a student does the exam at home, her answers go to the cloud, the teacher marks Section B on her OWN phone with a PIN, and the student sees her final result automatically.

---

## Live Links

- Student - Do Exam: https://preciousndegwa48.github.io/Grade-10-CRE-Exam/ - No PIN
- Teacher - Mark & View: https://preciousndegwa48.github.io/Grade-10-CRE-Exam/?teacher=1 - PIN: 1234 - Only teacher
- Database - Firebase: https://grade-10-cre-exam-default-rtdb.firebaseio.com - Google Account - Precious Ndegwa

Do NOT share the Teacher link + PIN with students. If a student opens teacher link without PIN, she cannot see anything.

---

## Exam Structure

- Personal Details: Name, Grade, School, Adm No, Date - Student fills
- Section A - MCQ: Q1 - Q20, 2 marks each, Total 40 marks, Computer Auto-Marks
- Section B - Written: Q21 - Q30, 6 marks each, Total 60 marks, Teacher Marks Manually
- TOTAL: 30 Questions, 100 marks

Time: 1 Hour 30 Minutes (1:30:00)
Timer: Starts when student taps Name box. Sticks to top. At 10 mins left turns red. At 0:00 auto-submits.

---

## How It Works - Full Flow

### 1. STUDENT - At Home, Alone
1. Opens Student Link on her phone
2. Fills Name, Grade 10, School, Adm No, Date
3. Timer starts - 1:30:00
4. Answers Section A - Clicks A/B/C/D for Q1-Q20
5. Answers Section B - Types answers for Q21-Q30
6. Clicks Submit Exam For Marking
7. Sees: Submitted! Sent to Teacher, Section A: 32 / 40, Section B: Waiting for Teacher to mark, Keep this page open. Your Total will appear here automatically.
8. She does NOT see marking box. She does NOT see Section B marks. She cannot mark herself.
9. She keeps page open. Every 10 seconds her phone checks Firebase for teacher release.

### 2. CLOUD - Firebase Realtime Database
- When she clicks Submit, her answers are sent to: https://grade-10-cre-exam-default-rtdb.firebaseio.com/results.json
- Saved as: Name, Adm, School, Grade, Section A Score (auto), MCQ Choices [0,1,2,3,-1...], Written Answers [Q21...Q30], Status: waiting, Section B: 0, Total: 0, Comment: ""
- This is the bridge between her phone and your phone. No Google Sheets, no app install needed.

### 3. TEACHER - On YOUR Phone, With PIN
1. Opens Teacher Link on YOUR phone: https://preciousndegwa48.github.io/Grade-10-CRE-Exam/?teacher=1
2. Enters PIN: 1234, Clicks Unlock Teacher View
3. Clicks Refresh, Sees list of students who submitted, e.g. Precious Ndegwa - Adm 123 - Section A: 32/40 - Waiting for you to mark
4. Clicks her name, Sees her work EXACTLY like she saw it:
   SECTION A - Her Choices Below Each Question
   Q1. In Genesis 1...
   A. God talking to angels
   B. The plurality within God - SHE CHOSE THIS - CORRECT - Correct (2/2)
   Green = She chose and correct. Red = She chose and wrong.
   SECTION B - Her Answers Below Each Question
   Q21. Explain FOUR ways...
   Her Answer: "Human beings are created in image of God because they can think, love..."
   Your Mark (0-6): [ 5 ] / 6
5. You type 0-6 for Q21-Q30
6. You type Comment: e.g. "Excellent on prophets, revise Abraham's promises"
7. Clicks RELEASE RESULTS TO HER
8. Confirms: Release? Section B: 45/60, Total: 77/100
9. Firebase updates to Status: released

### 4. STUDENT - Sees Result Automatically
- Within 10 seconds, on HER phone, without refreshing, appears:
  YOUR RESULT IS OUT!
  Section A: 32 / 40
  Section B: 45 / 60 (Marked by Teacher)
  TOTAL: 77 / 100
  Teacher Comment: Excellent on prophets...
  Print Result
- She can Print / Save as PDF.

---

## Marking Guide - Section B (0-6 Each)

Use this for every Q21-Q30:
- 0 = No answer / Completely wrong / Blank
- 1-2 = 1-2 correct points, weak explanation
- 3-4 = 3-4 correct points, fair explanation
- 5 = 5 correct points, good explanation, small mistake
- 6 = All points + clear, full explanation + example

Quick Guides:
- Q21 Imago Dei: Reason, Love, Create/Work, Rule/Dominion, Communicate, Conscience
- Q22 Fall Genesis 3: Serpent tempted Eve, ate fruit, gave Adam, hid, blamed. Consequences: Death, pain, broken relationship, banished, cursed ground
- Q23 Abraham Promises Gen 12:1-3: Great nation, Bless him, Make name great, Bless those who bless, All nations blessed, Land
- Q24 Moses Call Ex 3: Burning bush, "Moses Moses", Remove sandals, God of Abraham, Send to free Israel, "I AM". Lessons: God calls ordinary, God is holy, God provides, Obey
- Q25 Demand King 1 Sam 8: Samuel's sons corrupt, Wanted like other nations, Wanted king to fight, Samuel old, Rejected God as King
- Q26 Roles of Prophets: Foretell, Speak God's word, Warn sin, Call to repentance, Encourage, Anoint kings, Intercede
- Q27 Annunciation Luke 1: Gabriel to Mary, Favoured one, Conceive Jesus, Holy Spirit, Elizabeth pregnant, "I am Lord's servant". Lessons: Obedience, Humility, Faith
- Q28 Sermon on Mount Matt 5-7: Beatitudes, Salt and Light, Love enemies, Do not judge, Forgiveness, Treasure in heaven, Golden Rule
- Q29 Last Supper: Passover, Washed feet, Bread = Body, Wine = Blood, Betrayal predicted, New Covenant, "Do in remembrance". Significance: Remembers death, Forgiveness, Unity, Hope
- Q30 Love Neighbour in Kenya: Help needy, Visit sick/prisoners, Forgive, Share/give, Pray, Respect, Harambee/community work

---

## Files In This Repo

- index.html - ONLY FILE NEEDED - Student exam + Teacher view + CSS + JS all in one. ?teacher=1 shows teacher view, normal link shows student exam.
- README.md - This file - Full documentation.

This project now uses 1 file only (index.html). No script.js, no style.css, no teacher.html needed. Everything is inside index.html.

---

## Setup - If You Need To Rebuild (Step By Step)

### Step 1 - Firebase (Cloud) - Done Once
1. Go to console.firebase.google.com, Sign in with Google
2. Create Project, Name: Grade-10-CRE-Exam, Skip Gemini, Skip Analytics, Create
3. Left Menu, Build, Realtime Database, Create Database
4. Location: United States, Start in test mode, Enable
5. Copy URL: https://grade-10-cre-exam-default-rtdb.firebaseio.com
6. Rules Tab, Set to: { "rules": { ".read": true, ".write": true } }, Publish

### Step 2 - GitHub Pages
1. Create Repo: Grade-10-CRE-Exam, Public
2. Upload index.html + README.md only
3. Settings, Pages, Branch: main, Save
4. Wait 1 min, Open Student Link

### Step 3 - Change PIN / Firebase URL
- To change PIN: Edit index.html, Find const TEACHER_PIN = "1234", Change to your PIN, e.g. "2027"
- To change Firebase URL: Edit index.html, Find const FIREBASE_URL = "https://...", Paste new URL. Only 1 place to change now.

---

## How To Test Before Sending To Student

DO THIS EVERY TIME YOU CHANGE CODE:

1. Open Student Link in Incognito on your phone
2. Fill Name: TEST, Adm: TEST001, Answer 2-3 questions only
3. Click Submit, Should say "Submitted! Sent to Teacher"
4. Open Teacher Link in normal tab, PIN 1234, Refresh, Do you see TEST?
5. If YES, Works! Click TEST, Mark, Release, Go back to student tab, wait 10 secs, Do you see TOTAL?
6. If YES, Delete TEST from Firebase: Firebase Console, Realtime Database, results, Hover TEST, Delete
7. Now send real link to student.

If TEST does NOT appear:
- Check FIREBASE_URL is correct in index.html
- Check Firebase Rules are .read: true, .write: true
- Check Internet
- Check GitHub Pages deployed (wait 1 min, Incognito)

---

## Frequently Asked Questions

Q: She finished but I don't see her in teacher view?
A: She used OLD code before Firebase. Old code never sent to cloud. She must redo with NEW code. Or she didn't click Submit. Or she closed before sending finished.

Q: Can she see marking / cheat?
A: No. Student view has NO marking. Marking is ONLY in teacher view (?teacher=1) which needs PIN. Even if she opens teacher link, without PIN she sees nothing.

Q: Can I change questions?
A: Yes. Edit mcqQuestions and writtenQuestions in index.html only (1 place). Both student and teacher use same list, so they stay in sync.

Q: Can many students do at same time?
A: Yes. Each submission gets a unique ID in Firebase. Teacher list shows all students. Click each one separately.

Q: What if her phone goes off / internet cuts?
A: Her answers are only sent when she clicks Submit. Tell her: Do exam where internet is stable, don't close until you see "Submitted! Sent to Teacher".

Q: Can I reuse for other subjects?
A: Yes. Copy this repo, change questions in index.html, change Firebase project name, change title. System works for any subject.

Q: Do I need Google Sheets app?
A: No. This version uses Firebase, not Sheets. No app install needed. Works in Chrome browser only.

---

## Teacher Checklist - For Each Exam

- Code updated + tested with TEST
- TEST deleted from Firebase
- Sent student link to student
- Student submits
- Open teacher link, PIN, Refresh, See her name
- Mark Section B 0-6 each + Comment
- Click RELEASE, Confirm Total
- Tell student: "Check your page, your result is out"
- Optional: Screenshot total for records

---

## Support / Credits

Built by Precious Ndegwa
EduLedger / Glorious Kids Education Centre
December Holiday Assessment 2026

For help, check:
- Firebase URL: https://grade-10-cre-exam-default-rtdb.firebaseio.com
- Teacher PIN: 1234 (Change it if you want - see Setup Step 3)
