# Aria demo scripts: getting to the match results

Both scripts were run end to end in the prototype (scripted Standard mode) and reach the match cards. Type the quoted text, or tap the button with the same label.

## Setup
- **Alex (default):** nothing to change. Wearables show poor sleep and low hydration.
- **Alex 2.0:** open **Settings → Test user** and pick "Alex 2.0, 34 · asthma, breathing strain on wearables". Sleep and hydration are normal. Resting HR 84 bpm, HRV 30 ms and SpO₂ 92% are flagged.
- Switching user restarts the chat. Say "start over" at any time to reset.

---

## Script A: Alex (default): tension headache, sleep, dehydration

| # | You | Aria |
|---|-----|------|
| 1 | Tap **Yes, that’s correct** | "Your wearable flags: sleep, hydration, resting hr, hrv, skin temp. What symptoms are you experiencing today?" |
| 2 | Type: *I have a headache, I’m tired, and my throat is sore* | Restates in medical terms: headache, sore throat, fatigue. "Does this match?" |
| 3 | Tap **Yes, that’s accurate** | "How would you describe the headache?" |
| 4 | Tap **Mild: annoying, but I can function** | "How long have you had these symptoms?" |
| 5 | Tap **1–3 days** | Warning-sign screen (severe headache, stiff neck, fainting, vision changes) |
| 6 | Tap **None of the above** | "Is there anything else you’re noticing?" |
| 7 | Type: *No* | "Have you been under unusual stress lately?" |
| 8 | Tap **Yes** | "Do you feel dizzy or lightheaded?" |
| 9 | Tap **No** | Second safety check on the leading possibilities |
| 10 | Tap **None of the above** | Results |

**Results:** 1. Tension-type headache (95%), 2. Sleep deprivation (95%), 3. Mild dehydration (64%). The meter shows information gathered, and the reminder says these are possibilities, not a diagnosis.

Talking points: the wearable flags are treated as data, not diagnosis. Each card lists matching symptoms and what it doesn’t explain.

---

## Script B: Alex 2.0: asthma flare-up (breathing strain on wearables)

| # | You | Aria |
|---|-----|------|
| 1 | Tap **Yes, that’s correct** | "Your wearable flags: resting hr, hrv, SpO₂." (no sleep or hydration flags) |
| 2 | Type: *I’ve been coughing and wheezing more at night, and I get winded just climbing the stairs. My allergies are acting up too.* | Restates: wheezing, exertional breathlessness, cough, sneezing with itching. |
| 3 | Tap **Yes, that’s accurate** | "How long have you had these symptoms?" |
| 4 | Tap **1–3 days** | Warning-sign screen (trouble breathing, wheezing not relieved by inhaler, chest pain, fainting) |
| 5 | Tap **None of the above** | "Is there anything else you’re noticing?" |
| 6 | Type: *No* | "Do you have a runny or stuffy nose?" |
| 7 | Tap **No** | Results |

**Results:** 1. Asthma flare-up (77%), 2. Allergic rhinitis (47%), 3. Common cold (24%). The top card cites the low blood oxygen and raised resting heart rate from the wearable.

Talking points: same person, different wearable signals, a different top match. The asthma match only appears for users with an asthma history. Sleep deprivation does not appear, because Alex 2.0’s sleep is normal.

---

## Optional ending: the red-flag branch (either user)
After step 2 in either script, type *I just fainted* instead of continuing:
1. Aria flags "Fainting, confusion, or neurological change" and asks a follow-up screen. Tap **None of the above**.
2. Aria recommends 911 and texts the emergency contact (Jordan Rivera) per the saved permission.
3. Tap **I’ll continue here for now**, then **No, I’ll call emergency services**. The simulated 911 call starts.
4. To show the confirmation step instead, tap **Yes, I’m sure. Continue** and Aria keeps a warning on screen.

## Limit-test lines (for Q&A)
- *my vision is blurry* (twice): Aria admits it can’t match the symptom and offers a symptom list, care options, or "Start over".
- *I have a headache but no stiff neck and no fever*: negation is understood (headache only).
- At the 911 question, type *can I talk to a doctor instead?*: Aria shows care options and keeps the 911 choice.
