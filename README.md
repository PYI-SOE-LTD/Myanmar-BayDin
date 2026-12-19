# မြန်မာ့ နက္ခတ် ဗေဒင် · Myanmar Nakshatra Astrology

> Combined Myanmar traditional astrology — Nakshatra (နက္ခတ်) · Mahabote (မဟာဘုတ်) · Kasit (ကသစ်) · Graha Riding (ဂြိုဟ်စီး) · Bhumma (ဘုမ္မိ) · AI Reading

**Live app:** [https://pyi-soe-ltd.github.io/Myanmar-BayDin/](https://pyi-soe-ltd.github.io/Myanmar-BayDin/)

---

## Screenshot

![Myanmar Nakshatra Astrology App](public/Screen.png)

---

## Demo Video

<video src="public/MM_BayDin.mp4" controls width="100%"></video>

> 📥 [Download / Watch Demo Video](https://github.com/PYI-SOE-LTD/Myanmar-BayDin/raw/main/public/MM_BayDin.mp4)

---

## Features

- 🌙 **Nakshatra (နက္ခတ်)** — Moon mansion at birth (27 lunar mansions), Pada, Lord, Gana, Deity, Rashi, Dasha cycle
- 🏠 **Mahabote (မဟာဘုတ်)** — Birth house from Myanmar year + weekday (7-house system)
- 🗓️ **Kasit Mahabote (ကသစ်မဟာဘုတ်)** — Current year transit house · ✅ ကံကောင်း / ⚠️ သတိထားရန်
- 🪐 **Graha Riding (ဂြိုဟ်စီးဂြိုဟ်နင်း)** — Full 7-house planet chart (မူလ + ကသစ်) with comparison & age-period ruler
- ⏱ **Bhumma (ဘုမ္မိ)** — Three pressure levels (Small / Core / Great) with active-year highlighting
- 🔮 **AI Reading** — Burmese-language diagnostic narrative combining all systems, powered by Google Gemini (bring your own API key)
- 📅 Single date picker — auto-derives weekday, Myanmar year, afterNewYear, age
- 📱 Responsive, works on mobile

---

## Local Development

```bash
cd Myanmar-Astro
npm install
npm run dev                 # http://localhost:5173/
```

---

## GitHub Pages Deployment

### 1. Push to this repository

```bash
git remote set-url origin https://github.com/PYI-SOE-LTD/Myanmar-BayDin.git
git push origin main
```

### 2. Enable GitHub Pages

Go to repo → **Settings** → **Pages** → Source: **GitHub Actions**

### 3. Deploy

Push to `main` — GitHub Actions builds and deploys automatically.
Or: **Actions** → **Deploy to GitHub Pages** → **Run workflow**

---

## How It Works

| Layer | Input | Output |
|-------|-------|--------|
| **Nakshatra** | Birth date + time + timezone | Moon mansion, lord, gana, rashi, pada |
| **Mahabote** | Birth CE year + weekday | ဖွားဇာတာ (one of 7 houses) |
| **Kasit** | Current Myanmar year + weekday | This year's transit house |
| **Graha Riding** | Myanmar year (birth + current) | 7-house planet chart, age-period ruler |
| **Bhumma** | Age + birth weekday | Active pressure timing |
| **AI Reading** | All of the above | Burmese-language 6-section narrative |

> **AI key:** No API key is built into the app. Each user adds their own free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) in the AI Reading card. The key is stored only in that browser (localStorage) and sent directly to Google. The model is picked automatically from the models the key can use.

---

## Reference

All calculations follow traditional methodology documented in:
- 📖 [Mahabote Astrology Reference](https://github.com/PYI-SOE-LTD/Myanmar-BayDin/blob/main/public/Mahabote_astrology_reference5.md) — 22-section complete Myanmar astrology reference
- `graha_riding_guide.md` — Graha Riding full guide with +3 mod 7 formula

Sources: Myanmar Wikipedia · SharingKnowledges · CompuBaydaThukhuma · MyKyawZaya Blog

---

> **မြန်မာ့ဗေဒင်သည် ချက်ချင်းအဖြေပေးသည့် ပညာမဟုတ်ပါ —**
> **အလွှာလိုက် စစ်ဆေးသည့် ပညာရပ်ဖြစ်သည်။**
> *မှန်ကန်သောဆရာသည် ကံကြမ္မာကို မဟောပါ — တာဝန်ကို ထိုးဖော်ပြသည်။*
