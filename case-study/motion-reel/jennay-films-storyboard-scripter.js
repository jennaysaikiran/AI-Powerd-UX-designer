// Jennay · SaaS film storyboard case studies (Behance) · Figma Scripter script
// Generated from the film data in jennay-films/src/films — re-run `npx tsx scripts/make-figma.ts` after editing a film.
//
// HOW TO USE
// 1. Open a Figma file you can edit (a new file called "Jennay films" is best).
// 2. Drag the storyboard stills into the file: the PNGs in Behance-Case-Study/Jennay-Films/<Film>/storyboard/
//    (relayo-s1.png … relayo-s9.png, etc.). Figma names each layer after its file, and the script uses them.
// 3. Plugins > Scripter > New script, delete the sample, paste ALL of this, press Run (Ctrl+Enter).
//    Set ONLY below to build just one film (e.g. 'relayo'); leave it empty to build all five.
// Each film gets its own page "<Film> · case study" with one 1920 px frame made of section frames.
// Export each section as PNG (2×) and upload them in order as Behance image modules, with the MP4 as a video module.

const ONLY = '';          // '', 'relayo', 'tallix', 'polymind', 'helixa' or 'pulsera'
const STUDIO = 'Jennay';
const FILMS = [
 {
  "id": "Relayo",
  "name": "Relayo",
  "category": "AI workflow automation",
  "tagline": "Describe it once. Relayo runs it forever.",
  "url": "relayo.ai",
  "youtube": "",
  "fontName": "Plus Jakarta Sans",
  "voice": "Ava (US)",
  "palette": {
   "light": true,
   "bg": "#F6F4FF",
   "bg2": "#E6E0FF",
   "surface": "#FFFFFF",
   "surface2": "#F3F1FB",
   "line": "#E3DEF5",
   "text": "#17132E",
   "muted": "#6B6789",
   "accent": "#6D5CFF",
   "accent2": "#FF6FB5",
   "accent3": "#18C29C",
   "danger": "#FF5A5F"
  },
  "brief": {
   "summary": "A launch film for an AI automation tool that turns a sentence into a running workflow.",
   "challenge": "Automation tools look like spaghetti diagrams. The film had to make building a workflow feel as easy as typing a sentence.",
   "goal": "Show the full loop in one minute: describe it, watch it build, watch it run, see the hours come back.",
   "audience": "Ops leads and team managers at growing SaaS companies"
  },
  "vo": [
   {
    "t": 0.5,
    "text": "Copy. Paste. Repeat. Your team wasn't hired to be the glue between apps."
   },
   {
    "t": 6.8,
    "text": "Every day, hours vanish into exports, updates and follow-ups nobody remembers to finish."
   },
   {
    "t": 14.5,
    "text": "That's nearly ten hours a person, every week."
   },
   {
    "t": 18.8,
    "text": "Meet Relayo. Describe the work once, and A.I. runs it forever."
   },
   {
    "t": 24.5,
    "text": "Just type what you need in plain English. Relayo builds the workflow, step by step."
   },
   {
    "t": 32.5,
    "text": "Then it runs around the clock, across the apps your team already uses. No code. No babysitting."
   },
   {
    "t": 40.5,
    "text": "And you can see exactly how many hours come back to your team, week after week."
   },
   {
    "t": 48.5,
    "text": "Teams win back hundreds of hours a month, with hand-offs over three times faster."
   },
   {
    "t": 54.5,
    "text": "Let the busywork run itself. Start free at relayo dot A.I."
   }
  ],
  "scenes": [
   {
    "t": [
     0,
     6
    ],
    "act": "Problem",
    "name": "Hook",
    "visual": "Kinetic type, one word per beat: “Copy. Paste. Repeat. Stop.”, then the full line settles.",
    "vo": "Copy. Paste. Repeat. Your team wasn't hired to be the glue between apps.",
    "motion": "Each word springs from 125 % to 100 % with a blur pull; the last word gets the brand gradient.",
    "sound": "Low hit on every word; shimmer when the line lands.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     6,
     14
    ],
    "act": "Problem",
    "name": "The problem",
    "visual": "“Busywork is eating your week”, surrounded by 6 scattered tool cards: Export CSV, Update CRM, Ping #sales, Chase approvals…",
    "vo": "Every day, hours vanish into exports, updates and follow-ups nobody remembers to finish.",
    "motion": "Cards pop in on a ¾-beat stagger, shake harder for 2 beats, then flash red on the downbeat.",
    "sound": "Pops per card, glitch on the shake, stamp on the red flash.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     14,
     18
    ],
    "act": "Problem",
    "name": "The cost",
    "visual": "Huge counter runs to 9.5 h: “lost to copy-paste work, per person, every week”.",
    "vo": "That's nearly ten hours a person, every week.",
    "motion": "Count-up over 2 beats with cubic ease-out; the line rises in under it.",
    "sound": "Tick every 3 frames, ping on the final number, riser into the drop.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     18,
     24
    ],
    "act": "Solution",
    "name": "Product reveal",
    "visual": "Relayo mark draws on, the wordmark rises letter by letter, then “Describe it once. Relayo runs it forever.” and relayo.ai.",
    "vo": "Meet Relayo. Describe the work once, and A.I. runs it forever.",
    "motion": "One silent beat, then the logo lands on the drop with a ring burst; letters stagger 2 frames.",
    "sound": "Sub drop + impact + bell sting on the logo.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     24,
     32
    ],
    "act": "Solution",
    "name": "Type it. Get a workflow.",
    "visual": "Prompt typed: “When a lead signs up, enrich it and alert sales”. Workflow builds left to right: New sign-up → AI enrich → Score lead → Add to CRM → Alert #sales. Data packets flow along the edges. Pop-up: “Workflow live in 12 s”.",
    "vo": "Just type what you need in plain English. Relayo builds the workflow, step by step.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Key tap per typed character, clicks, pops per result, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     32,
     40
    ],
    "act": "Solution",
    "name": "Runs while you sleep",
    "visual": "6 rows slide in and resolve from “Running” to “Done” as a progress bar fills. Pop-up: “1,284 tasks done today”.",
    "vo": "Then it runs around the clock, across the apps your team already uses. No code. No babysitting.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     40,
     48
    ],
    "act": "Solution",
    "name": "Watch the hours come back",
    "visual": "KPI tiles (Hours saved, Tasks automated, Errors) count up, then an area chart draws itself. Pop-up: “+212 hours this month”.",
    "vo": "And you can see exactly how many hours come back to your team, week after week.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     48,
     54
    ],
    "act": "Proof",
    "name": "Proof",
    "visual": "Three stat cards count up: 212 h saved per team, every month · 3.4× faster hand-offs · 99.9% successful runs.",
    "vo": "Teams win back hundreds of hours a month, with hand-offs over three times faster.",
    "motion": "Cards rise one beat apart; numbers count over 2 beats in the brand gradient.",
    "sound": "Hit + ticks per card, ping on each final number.",
    "transition": "Cross-fade"
   },
   {
    "t": [
     54,
     60
    ],
    "act": "Call to action",
    "name": "Call to action",
    "visual": "Relayo lockup, “Let the busywork run itself.”, the “Start free” button gets clicked, then the Jennay sign-off.",
    "vo": "Let the busywork run itself. Start free at relayo dot A.I.",
    "motion": "Lockup and headline rise, button pops, cursor clicks it; the frame clears for the Jennay wordmark.",
    "sound": "Sting, click + success, shimmer on the sign-off.",
    "transition": "Fade to the Jennay sign-off"
   }
  ],
  "swatches": [
   [
    "#F6F4FF",
    "Background"
   ],
   [
    "#FFFFFF",
    "Surface"
   ],
   [
    "#6D5CFF",
    "Primary"
   ],
   [
    "#FF6FB5",
    "Secondary"
   ],
   [
    "#18C29C",
    "Success"
   ],
   [
    "#17132E",
    "Ink"
   ]
  ],
  "proof": [
   [
    "212 h",
    "saved per team, every month"
   ],
   [
    "3.4×",
    "faster hand-offs"
   ],
   [
    "99.9%",
    "successful runs"
   ]
  ]
 },
 {
  "id": "Tallix",
  "name": "Tallix",
  "category": "AI finance copilot",
  "tagline": "The AI copilot for modern finance teams.",
  "url": "tallix.ai",
  "youtube": "",
  "fontName": "Space Grotesk",
  "voice": "Andrew (US)",
  "palette": {
   "light": false,
   "bg": "#06090A",
   "bg2": "#0C1A14",
   "surface": "#0F1714",
   "surface2": "#16201C",
   "line": "#24342D",
   "text": "#EEF5F0",
   "muted": "#85968D",
   "accent": "#C6FF3D",
   "accent2": "#2FE6B5",
   "accent3": "#C6FF3D",
   "danger": "#FF5C5C"
  },
  "brief": {
   "summary": "A product launch film for an AI copilot that closes the books for finance teams.",
   "challenge": "Finance software is dense and serious. The film had to feel fast and confident without hiding the numbers.",
   "goal": "Show reconciliation, forecasting and plain-English answers, each in one clear scene.",
   "audience": "CFOs, controllers and finance ops teams"
  },
  "vo": [
   {
    "t": 0.5,
    "text": "What if month-end close took hours, not weeks?"
   },
   {
    "t": 6.8,
    "text": "Finance teams still chase receipts, match transactions by hand, and rebuild the same spreadsheets."
   },
   {
    "t": 14.5,
    "text": "Closing the books takes eleven days on average."
   },
   {
    "t": 18.8,
    "text": "Introducing Tallix. The A.I. copilot for modern finance teams."
   },
   {
    "t": 24.5,
    "text": "Tallix reconciles thousands of transactions in seconds, and flags only what needs a human."
   },
   {
    "t": 32.5,
    "text": "Live cash forecasts update themselves, so you always know your runway."
   },
   {
    "t": 40.5,
    "text": "And when something looks off, just ask. Tallix explains the numbers, with sources."
   },
   {
    "t": 48.5,
    "text": "Close in three days instead of eleven, with a full audit trail."
   },
   {
    "t": 54.5,
    "text": "Close faster. Know sooner. Get early access at tallix dot A.I."
   }
  ],
  "scenes": [
   {
    "t": [
     0,
     6
    ],
    "act": "Problem",
    "name": "Hook",
    "visual": "Kinetic type, one word per beat: “Close the books in hours.”, then the full line settles.",
    "vo": "What if month-end close took hours, not weeks?",
    "motion": "Each word springs from 125 % to 100 % with a blur pull; the last word gets the brand gradient.",
    "sound": "Low hit on every word; shimmer when the line lands.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     6,
     14
    ],
    "act": "Problem",
    "name": "The problem",
    "visual": "“Month-end is still manual”, surrounded by 6 scattered tool cards: 2,431 unmatched, bank_feed_v3_final.xlsx, Missing receipts, FX mismatch…",
    "vo": "Finance teams still chase receipts, match transactions by hand, and rebuild the same spreadsheets.",
    "motion": "Cards pop in on a ¾-beat stagger, shake harder for 2 beats, then flash red on the downbeat.",
    "sound": "Pops per card, glitch on the shake, stamp on the red flash.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     14,
     18
    ],
    "act": "Problem",
    "name": "The cost",
    "visual": "Huge counter runs to 11 days: “is the average month-end close”.",
    "vo": "Closing the books takes eleven days on average.",
    "motion": "Count-up over 2 beats with cubic ease-out; the line rises in under it.",
    "sound": "Tick every 3 frames, ping on the final number, riser into the drop.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     18,
     24
    ],
    "act": "Solution",
    "name": "Product reveal",
    "visual": "Tallix mark draws on, the wordmark rises letter by letter, then “Your AI finance copilot.” and tallix.ai.",
    "vo": "Introducing Tallix. The A.I. copilot for modern finance teams.",
    "motion": "One silent beat, then the logo lands on the drop with a ring burst; letters stagger 2 frames.",
    "sound": "Sub drop + impact + bell sting on the logo.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     24,
     32
    ],
    "act": "Solution",
    "name": "Matches itself. Instantly.",
    "visual": "6 rows slide in and resolve from “Unmatched” to “Matched” as a progress bar fills. Pop-up: “2,431 transactions matched”.",
    "vo": "Tallix reconciles thousands of transactions in seconds, and flags only what needs a human.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     32,
     40
    ],
    "act": "Solution",
    "name": "Cash, thirteen weeks out",
    "visual": "KPI tiles (Cash, Burn, Runway) count up, then an area chart draws itself with a dashed AI forecast zone. Pop-up: “Runway: 27 months”.",
    "vo": "Live cash forecasts update themselves, so you always know your runway.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     40,
     48
    ],
    "act": "Solution",
    "name": "Ask your ledger anything",
    "visual": "Prompt typed: “Why did software spend jump 18% in October?”. Sources (Ledger, Bills, Cards) tick off, then ranked answer cards stream in. Pop-up: “Answer linked to 14 entries”.",
    "vo": "And when something looks off, just ask. Tallix explains the numbers, with sources.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Key tap per typed character, clicks, pops per result, notify chime.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     48,
     54
    ],
    "act": "Proof",
    "name": "Proof",
    "visual": "Three stat cards count up: 3 days to close, down from eleven · 72% less manual matching · 100% audit-ready trail.",
    "vo": "Close in three days instead of eleven, with a full audit trail.",
    "motion": "Cards rise one beat apart; numbers count over 2 beats in the brand gradient.",
    "sound": "Hit + ticks per card, ping on each final number.",
    "transition": "Cross-fade"
   },
   {
    "t": [
     54,
     60
    ],
    "act": "Call to action",
    "name": "Call to action",
    "visual": "Tallix lockup, “Close faster. Know sooner.”, the “Get early access” button gets clicked, then the Jennay sign-off.",
    "vo": "Close faster. Know sooner. Get early access at tallix dot A.I.",
    "motion": "Lockup and headline rise, button pops, cursor clicks it; the frame clears for the Jennay wordmark.",
    "sound": "Sting, click + success, shimmer on the sign-off.",
    "transition": "Fade to the Jennay sign-off"
   }
  ],
  "swatches": [
   [
    "#06090A",
    "Background"
   ],
   [
    "#0F1714",
    "Surface"
   ],
   [
    "#C6FF3D",
    "Primary"
   ],
   [
    "#2FE6B5",
    "Secondary"
   ],
   [
    "#C6FF3D",
    "Success"
   ],
   [
    "#EEF5F0",
    "Ink"
   ]
  ],
  "proof": [
   [
    "3 days",
    "to close, down from eleven"
   ],
   [
    "72%",
    "less manual matching"
   ],
   [
    "100%",
    "audit-ready trail"
   ]
  ]
 },
 {
  "id": "Polymind",
  "name": "Polymind",
  "category": "Multi-model AI workspace",
  "tagline": "All your AI. One calm workspace.",
  "url": "polymind.app",
  "youtube": "",
  "fontName": "Sora",
  "voice": "Emma (US)",
  "palette": {
   "light": false,
   "bg": "#0A0714",
   "bg2": "#1A0F33",
   "surface": "#140F22",
   "surface2": "#1D1631",
   "line": "#2E2546",
   "text": "#F5F2FF",
   "muted": "#9A92B8",
   "accent": "#FF8A3D",
   "accent2": "#B45CFF",
   "accent3": "#38D6FF",
   "danger": "#FF4D6D"
  },
  "brief": {
   "summary": "A promo film for a workspace that puts every leading AI model in one place.",
   "challenge": "‘Multi-model AI’ is abstract. The film had to make comparing models visible and obviously useful.",
   "goal": "Show one prompt answered by three models, shared templates, and one clear bill.",
   "audience": "Marketing, product and content teams already paying for several AI tools"
  },
  "vo": [
   {
    "t": 0.5,
    "text": "One workspace. Every leading A.I. model. Finally in one place."
   },
   {
    "t": 6.8,
    "text": "Your team juggles six A.I. subscriptions, a dozen tabs, and prompts lost in old chats."
   },
   {
    "t": 14.5,
    "text": "That's over fourteen hundred dollars a year, per person."
   },
   {
    "t": 18.8,
    "text": "Meet Polymind. All your A.I., in one calm workspace."
   },
   {
    "t": 24.5,
    "text": "Ask once, and compare answers from several models side by side. Keep the best one."
   },
   {
    "t": 32.5,
    "text": "Save your best prompts as templates, and share them with the whole team."
   },
   {
    "t": 40.5,
    "text": "With one bill and clear usage controls, you always know what A.I. is costing you."
   },
   {
    "t": 48.5,
    "text": "Teams cut their A.I. spend by up to sixty-eight percent."
   },
   {
    "t": 54.5,
    "text": "Think in every model. Try Polymind free today."
   }
  ],
  "scenes": [
   {
    "t": [
     0,
     6
    ],
    "act": "Problem",
    "name": "Hook",
    "visual": "Kinetic type, one word per beat: “One workspace. Every AI.”, then the full line settles.",
    "vo": "One workspace. Every leading A.I. model. Finally in one place.",
    "motion": "Each word springs from 125 % to 100 % with a blur pull; the last word gets the brand gradient.",
    "sound": "Low hit on every word; shimmer when the line lands.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     6,
     14
    ],
    "act": "Problem",
    "name": "The problem",
    "visual": "“Too many AI tabs”, surrounded by 6 scattered tool cards: Chat tab #1, Image tool, Another login, Lost prompt…",
    "vo": "Your team juggles six A.I. subscriptions, a dozen tabs, and prompts lost in old chats.",
    "motion": "Cards pop in on a ¾-beat stagger, shake harder for 2 beats, then flash red on the downbeat.",
    "sound": "Pops per card, glitch on the shake, stamp on the red flash.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     14,
     18
    ],
    "act": "Problem",
    "name": "The cost",
    "visual": "Huge counter runs to $1440: “a year, per person, on scattered AI tools”.",
    "vo": "That's over fourteen hundred dollars a year, per person.",
    "motion": "Count-up over 2 beats with cubic ease-out; the line rises in under it.",
    "sound": "Tick every 3 frames, ping on the final number, riser into the drop.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     18,
     24
    ],
    "act": "Solution",
    "name": "Product reveal",
    "visual": "Polymind mark draws on, the wordmark rises letter by letter, then “All your AI. One calm workspace.” and polymind.app.",
    "vo": "Meet Polymind. All your A.I., in one calm workspace.",
    "motion": "One silent beat, then the logo lands on the drop with a ring burst; letters stagger 2 frames.",
    "sound": "Sub drop + impact + bell sting on the logo.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     24,
     32
    ],
    "act": "Solution",
    "name": "Ask once. Compare models.",
    "visual": "Prompt typed: “Write a launch line for our new analytics feature”. Three model columns (Atlas, Nova, Sage) stream their answers; the cursor keeps the best one. Pop-up: “Saved to Launch kit”.",
    "vo": "Ask once, and compare answers from several models side by side. Keep the best one.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Key tap per typed character, clicks, pops per result, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     32,
     40
    ],
    "act": "Solution",
    "name": "Prompts your team can share",
    "visual": "A grid of shared prompt templates pops in: Blog outline, Sales email, Bug triage, Brand voice, Meeting recap, SEO brief. Pop-up: “Shared with Marketing”.",
    "vo": "Save your best prompts as templates, and share them with the whole team.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     40,
     48
    ],
    "act": "Solution",
    "name": "One bill. Full control.",
    "visual": "KPI tiles (Usage, Spend, Seats) count up, then an area chart draws itself. Pop-up: “Saved $9,840 this quarter”.",
    "vo": "With one bill and clear usage controls, you always know what A.I. is costing you.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     48,
     54
    ],
    "act": "Proof",
    "name": "Proof",
    "visual": "Three stat cards count up: 1 workspace instead of six AI tools · 68% lower AI spend · 12k+ prompts reused by teams.",
    "vo": "Teams cut their A.I. spend by up to sixty-eight percent.",
    "motion": "Cards rise one beat apart; numbers count over 2 beats in the brand gradient.",
    "sound": "Hit + ticks per card, ping on each final number.",
    "transition": "Cross-fade"
   },
   {
    "t": [
     54,
     60
    ],
    "act": "Call to action",
    "name": "Call to action",
    "visual": "Polymind lockup, “Think in every model.”, the “Try Polymind free” button gets clicked, then the Jennay sign-off.",
    "vo": "Think in every model. Try Polymind free today.",
    "motion": "Lockup and headline rise, button pops, cursor clicks it; the frame clears for the Jennay wordmark.",
    "sound": "Sting, click + success, shimmer on the sign-off.",
    "transition": "Fade to the Jennay sign-off"
   }
  ],
  "swatches": [
   [
    "#0A0714",
    "Background"
   ],
   [
    "#140F22",
    "Surface"
   ],
   [
    "#FF8A3D",
    "Primary"
   ],
   [
    "#B45CFF",
    "Secondary"
   ],
   [
    "#38D6FF",
    "Success"
   ],
   [
    "#F5F2FF",
    "Ink"
   ]
  ],
  "proof": [
   [
    "1",
    "workspace instead of six AI tools"
   ],
   [
    "68%",
    "lower AI spend"
   ],
   [
    "12k+",
    "prompts reused by teams"
   ]
  ]
 },
 {
  "id": "Helixa",
  "name": "Helixa",
  "category": "Life-science intelligence",
  "tagline": "AI intelligence for life sciences.",
  "url": "helixa.bio",
  "youtube": "",
  "fontName": "DM Sans",
  "voice": "Sonia (UK)",
  "palette": {
   "light": true,
   "bg": "#F3FAF8",
   "bg2": "#DDF1EB",
   "surface": "#FFFFFF",
   "surface2": "#F1F7F5",
   "line": "#D9EAE4",
   "text": "#0B2545",
   "muted": "#5E7480",
   "accent": "#00A389",
   "accent2": "#2D6CDF",
   "accent3": "#00A389",
   "danger": "#E5484D"
  },
  "brief": {
   "summary": "An explainer for an AI platform that maps experts and signals across life-science research.",
   "challenge": "Medical affairs research is slow and invisible work. The film had to show months of searching collapsing into one question.",
   "goal": "Move from a plain-language search to an expert network to live alerts, in a calm clinical style.",
   "audience": "Medical affairs, MSL and clinical teams in pharma and biotech"
  },
  "vo": [
   {
    "t": 0.5,
    "text": "In life sciences, finding the right expert can take months."
   },
   {
    "t": 6.8,
    "text": "The signals are scattered across papers, trials and congress abstracts, stitched together by hand."
   },
   {
    "t": 14.5,
    "text": "Mapping one indication can take over a hundred and twenty hours."
   },
   {
    "t": 18.8,
    "text": "Meet Helixa. A.I. intelligence, built for life sciences."
   },
   {
    "t": 24.5,
    "text": "Ask in plain language. Helixa searches millions of papers and trials, and ranks the experts who matter."
   },
   {
    "t": 32.5,
    "text": "Explore their networks to see who influences whom, and spot rising stars early."
   },
   {
    "t": 40.5,
    "text": "With live alerts, your team never misses a new trial, paper or congress talk."
   },
   {
    "t": 48.5,
    "text": "Medical teams cut research time by up to ninety percent."
   },
   {
    "t": 54.5,
    "text": "Know the field. Request a demo at helixa dot bio."
   }
  ],
  "scenes": [
   {
    "t": [
     0,
     6
    ],
    "act": "Problem",
    "name": "Hook",
    "visual": "Kinetic type, one word per beat: “Find the right experts. Faster.”, then the full line settles.",
    "vo": "In life sciences, finding the right expert can take months.",
    "motion": "Each word springs from 125 % to 100 % with a blur pull; the last word gets the brand gradient.",
    "sound": "Low hit on every word; shimmer when the line lands.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     6,
     14
    ],
    "act": "Problem",
    "name": "The problem",
    "visual": "“Insights are buried everywhere”, surrounded by 6 scattered tool cards: Publication export, Trial registry, Congress PDFs, CRM notes…",
    "vo": "The signals are scattered across papers, trials and congress abstracts, stitched together by hand.",
    "motion": "Cards pop in on a ¾-beat stagger, shake harder for 2 beats, then flash red on the downbeat.",
    "sound": "Pops per card, glitch on the shake, stamp on the red flash.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     14,
     18
    ],
    "act": "Problem",
    "name": "The cost",
    "visual": "Huge counter runs to 120+ h: “to map the experts for a single indication”.",
    "vo": "Mapping one indication can take over a hundred and twenty hours.",
    "motion": "Count-up over 2 beats with cubic ease-out; the line rises in under it.",
    "sound": "Tick every 3 frames, ping on the final number, riser into the drop.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     18,
     24
    ],
    "act": "Solution",
    "name": "Product reveal",
    "visual": "Helixa mark draws on, the wordmark rises letter by letter, then “AI intelligence for life sciences.” and helixa.bio.",
    "vo": "Meet Helixa. A.I. intelligence, built for life sciences.",
    "motion": "One silent beat, then the logo lands on the drop with a ring burst; letters stagger 2 frames.",
    "sound": "Sub drop + impact + bell sting on the logo.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     24,
     32
    ],
    "act": "Solution",
    "name": "Ask in plain language",
    "visual": "Prompt typed: “Top heart failure researchers in Germany since 2022”. Sources (Publications, Trials, Congresses) tick off, then ranked answer cards stream in. Pop-up: “128 experts ranked”.",
    "vo": "Ask in plain language. Helixa searches millions of papers and trials, and ranks the experts who matter.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Key tap per typed character, clicks, pops per result, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     32,
     40
    ],
    "act": "Solution",
    "name": "See the whole network",
    "visual": "An expert network grows from Dr. Weber: 7 connected researchers, then three rising stars pulse. Pop-up: “3 rising stars found”.",
    "vo": "Explore their networks to see who influences whom, and spot rising stars early.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     40,
     48
    ],
    "act": "Solution",
    "name": "Never miss a new signal",
    "visual": "6 rows slide in and resolve from “Scanning” to “New” as a progress bar fills. Pop-up: “6 new signals this week”.",
    "vo": "With live alerts, your team never misses a new trial, paper or congress talk.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     48,
     54
    ],
    "act": "Proof",
    "name": "Proof",
    "visual": "Three stat cards count up: 90% less research time · 40M+ publications indexed · 3× faster expert mapping.",
    "vo": "Medical teams cut research time by up to ninety percent.",
    "motion": "Cards rise one beat apart; numbers count over 2 beats in the brand gradient.",
    "sound": "Hit + ticks per card, ping on each final number.",
    "transition": "Cross-fade"
   },
   {
    "t": [
     54,
     60
    ],
    "act": "Call to action",
    "name": "Call to action",
    "visual": "Helixa lockup, “Know the field. Lead the conversation.”, the “Request a demo” button gets clicked, then the Jennay sign-off.",
    "vo": "Know the field. Request a demo at helixa dot bio.",
    "motion": "Lockup and headline rise, button pops, cursor clicks it; the frame clears for the Jennay wordmark.",
    "sound": "Sting, click + success, shimmer on the sign-off.",
    "transition": "Fade to the Jennay sign-off"
   }
  ],
  "swatches": [
   [
    "#F3FAF8",
    "Background"
   ],
   [
    "#FFFFFF",
    "Surface"
   ],
   [
    "#00A389",
    "Primary"
   ],
   [
    "#2D6CDF",
    "Secondary"
   ],
   [
    "#00A389",
    "Success"
   ],
   [
    "#0B2545",
    "Ink"
   ]
  ],
  "proof": [
   [
    "90%",
    "less research time"
   ],
   [
    "40M+",
    "publications indexed"
   ],
   [
    "3×",
    "faster expert mapping"
   ]
  ]
 },
 {
  "id": "Pulsera",
  "name": "Pulsera",
  "category": "Pharma commercial analytics",
  "tagline": "Real-time commercial intelligence for pharma.",
  "url": "pulsera.health",
  "youtube": "",
  "fontName": "Outfit",
  "voice": "Brian (US)",
  "palette": {
   "light": false,
   "bg": "#060B1A",
   "bg2": "#0F1F42",
   "surface": "#0E1730",
   "surface2": "#15203D",
   "line": "#243358",
   "text": "#EEF3FF",
   "muted": "#8B9AC0",
   "accent": "#FF5E5B",
   "accent2": "#4CC9F0",
   "accent3": "#3DDC97",
   "danger": "#FF5E5B"
  },
  "brief": {
   "summary": "An explainer for a real-time commercial analytics platform for pharma brands.",
   "challenge": "Prescription data is late and spreadsheet-bound. The film had to make ‘real time’ something you can see on a map.",
   "goal": "Show territory shifts, an AI forecast and a ranked next best action for every rep.",
   "audience": "Pharma brand leads, commercial ops and field-force managers"
  },
  "vo": [
   {
    "t": 0.5,
    "text": "Every prescription tells a story. Most teams read it weeks too late."
   },
   {
    "t": 6.8,
    "text": "Commercial teams wait on weekly files, stitch spreadsheets together, and miss the moment to act."
   },
   {
    "t": 14.5,
    "text": "By the time the data lands, it's six weeks old."
   },
   {
    "t": 18.8,
    "text": "Meet Pulsera. Real-time commercial intelligence for pharma."
   },
   {
    "t": 24.5,
    "text": "See prescribing shifts across every territory, as they happen."
   },
   {
    "t": 32.5,
    "text": "A.I. forecasts demand by brand and region, so launches land where they should."
   },
   {
    "t": 40.5,
    "text": "And every rep gets a next best action, ranked and ready for Monday morning."
   },
   {
    "t": 48.5,
    "text": "Data that's one day fresh, and field calls that are twenty-three percent more productive."
   },
   {
    "t": 54.5,
    "text": "See the market, and move first. Book a demo at pulsera dot health."
   }
  ],
  "scenes": [
   {
    "t": [
     0,
     6
    ],
    "act": "Problem",
    "name": "Hook",
    "visual": "Kinetic type, one word per beat: “Every prescription tells a story.”, then the full line settles.",
    "vo": "Every prescription tells a story. Most teams read it weeks too late.",
    "motion": "Each word springs from 125 % to 100 % with a blur pull; the last word gets the brand gradient.",
    "sound": "Low hit on every word; shimmer when the line lands.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     6,
     14
    ],
    "act": "Problem",
    "name": "The problem",
    "visual": "“The data arrives too late”, surrounded by 6 scattered tool cards: Weekly Rx file, Territory sheet, CRM export, Claims lag: 6 weeks…",
    "vo": "Commercial teams wait on weekly files, stitch spreadsheets together, and miss the moment to act.",
    "motion": "Cards pop in on a ¾-beat stagger, shake harder for 2 beats, then flash red on the downbeat.",
    "sound": "Pops per card, glitch on the shake, stamp on the red flash.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     14,
     18
    ],
    "act": "Problem",
    "name": "The cost",
    "visual": "Huge counter runs to 6 weeks: “before field teams see a market shift”.",
    "vo": "By the time the data lands, it's six weeks old.",
    "motion": "Count-up over 2 beats with cubic ease-out; the line rises in under it.",
    "sound": "Tick every 3 frames, ping on the final number, riser into the drop.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     18,
     24
    ],
    "act": "Solution",
    "name": "Product reveal",
    "visual": "Pulsera mark draws on, the wordmark rises letter by letter, then “Real-time commercial intelligence for pharma.” and pulsera.health.",
    "vo": "Meet Pulsera. Real-time commercial intelligence for pharma.",
    "motion": "One silent beat, then the logo lands on the drop with a ring burst; letters stagger 2 frames.",
    "sound": "Sub drop + impact + bell sting on the logo.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     24,
     32
    ],
    "act": "Solution",
    "name": "Spot shifts as they happen",
    "visual": "A dot-grid map lights up territory hotspots (Boston, New York, Chicago, Atlanta…) beside a ranked change list. Pop-up: “Atlanta: +15% new patient starts”.",
    "vo": "See prescribing shifts across every territory, as they happen.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     32,
     40
    ],
    "act": "Solution",
    "name": "Forecast demand with AI",
    "visual": "KPI tiles (NBRx, TRx, Share) count up, then an area chart draws itself with a dashed AI forecast zone. Pop-up: “Q3 forecast: +9.4% TRx”.",
    "vo": "A.I. forecasts demand by brand and region, so launches land where they should.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Push left with motion blur"
   },
   {
    "t": [
     40,
     48
    ],
    "act": "Solution",
    "name": "Next best action for every rep",
    "visual": "6 rows slide in and resolve from “Queued” to “Sent” as a progress bar fills. Pop-up: “18 actions sent to the field”.",
    "vo": "And every rep gets a next best action, ranked and ready for Monday morning.",
    "motion": "App window tilts up 22° → 0°; cursor travels on an arc, clicks with a ripple; results stagger every ½ beat.",
    "sound": "Clicks, pops per result, success chord, notify chime.",
    "transition": "Zoom through with blur"
   },
   {
    "t": [
     48,
     54
    ],
    "act": "Proof",
    "name": "Proof",
    "visual": "Three stat cards count up: 1 day data freshness, down from 6 weeks · 23% more productive field calls · 94% forecast accuracy.",
    "vo": "Data that's one day fresh, and field calls that are twenty-three percent more productive.",
    "motion": "Cards rise one beat apart; numbers count over 2 beats in the brand gradient.",
    "sound": "Hit + ticks per card, ping on each final number.",
    "transition": "Cross-fade"
   },
   {
    "t": [
     54,
     60
    ],
    "act": "Call to action",
    "name": "Call to action",
    "visual": "Pulsera lockup, “See the market. Move first.”, the “Book a demo” button gets clicked, then the Jennay sign-off.",
    "vo": "See the market, and move first. Book a demo at pulsera dot health.",
    "motion": "Lockup and headline rise, button pops, cursor clicks it; the frame clears for the Jennay wordmark.",
    "sound": "Sting, click + success, shimmer on the sign-off.",
    "transition": "Fade to the Jennay sign-off"
   }
  ],
  "swatches": [
   [
    "#060B1A",
    "Background"
   ],
   [
    "#0E1730",
    "Surface"
   ],
   [
    "#FF5E5B",
    "Primary"
   ],
   [
    "#4CC9F0",
    "Secondary"
   ],
   [
    "#3DDC97",
    "Success"
   ],
   [
    "#EEF3FF",
    "Ink"
   ]
  ],
  "proof": [
   [
    "1 day",
    "data freshness, down from 6 weeks"
   ],
   [
    "23%",
    "more productive field calls"
   ],
   [
    "94%",
    "forecast accuracy"
   ]
  ]
 }
];

const W = 1920, PAD = 160, CW = W - PAD * 2;

// ---------- colour + paint helpers ----------
const C = (hex) => { const h = hex.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
const solid = (hex, opacity = 1) => [{ type: 'SOLID', color: C(hex), opacity }];
const grad = (stops, dir = 'v') => [{
  type: 'GRADIENT_LINEAR',
  gradientTransform: dir === 'v' ? [[0, 1, 0], [-1, 0, 1]] : (dir === 'd' ? [[0.7, 0.7, 0], [-0.7, 0.7, 0.5]] : [[1, 0, 0], [0, 1, 0]]),
  gradientStops: stops.map((h, i) => ({ position: i / (stops.length - 1), color: Object.assign(C(h), { a: 1 }) })),
}];
const shadow = (a = 0.3, y = 24, r = 64) => [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

// current film theme (set per film)
let K = {}, FILM = null;
function theme(f) {
  const p = f.palette;
  K = { bg: p.bg, bg2: p.bg2, card: p.surface, card2: p.surface2, line: p.line, text: p.text, soft: p.light ? '#4A5168' : '#C4C6D6', mute: p.muted, accent: p.accent, accent2: p.accent2, accent3: p.accent3, danger: p.danger, light: p.light, white: '#FFFFFF', onAccent: p.light ? '#FFFFFF' : p.bg };
  FILM = f;
}

// ---------- fonts: Inter for body, each film's brand font for display ----------
const FONT = {}, BRAND = {};
const STYLES = { 'Regular': ['Regular'], 'Medium': ['Medium', 'Regular'], 'Semi Bold': ['SemiBold', 'Semi Bold', 'Medium'], 'Bold': ['Bold', 'SemiBold'], 'Extra Bold': ['ExtraBold', 'Extra Bold', 'Bold'] };
async function loadFamily(family, target) {
  let avail = [];
  try { avail = (await figma.listAvailableFontsAsync()).filter((x) => x.fontName.family === family).map((x) => x.fontName); } catch (e) { avail = []; }
  for (const style of Object.keys(STYLES)) {
    let chosen = null;
    for (const s of STYLES[style]) {
      const hit = avail.find((x) => x.style.replace(/\s/g, '').toLowerCase() === s.replace(/\s/g, '').toLowerCase());
      if (hit) { try { await figma.loadFontAsync(hit); chosen = hit; break; } catch (e) { /* next */ } }
    }
    target[style] = chosen || FONT[style];
  }
  return avail.length > 0;
}
async function loadFonts(films) {
  for (const style of Object.keys(STYLES)) { const f = { family: 'Inter', style }; await figma.loadFontAsync(f); FONT[style] = f; }
  const missing = [];
  for (const f of films) { BRAND[f.id] = {}; if (!(await loadFamily(f.fontName, BRAND[f.id]))) missing.push(f.fontName); }
  return missing;
}

// ---------- layout helpers ----------
function AL(dir, o) {
  o = o || {};
  const f = figma.createFrame();
  f.layoutMode = dir;
  if (o.w) f.resize(o.w, 10);
  f.primaryAxisSizingMode = (o.w && dir === 'HORIZONTAL') ? 'FIXED' : 'AUTO';
  f.counterAxisSizingMode = (o.w && dir === 'VERTICAL') ? 'FIXED' : 'AUTO';
  f.fills = o.fill ? (typeof o.fill === 'string' ? solid(o.fill, o.opacity == null ? 1 : o.opacity) : o.fill) : [];
  f.itemSpacing = o.gap || 0;
  const p = o.pad || 0;
  const q = Array.isArray(p) ? (p.length === 2 ? [p[0], p[1], p[0], p[1]] : p) : [p, p, p, p];
  f.paddingTop = q[0]; f.paddingRight = q[1]; f.paddingBottom = q[2]; f.paddingLeft = q[3];
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) { f.strokes = solid(o.stroke, o.strokeOpacity == null ? 1 : o.strokeOpacity); f.strokeWeight = o.strokeW || 1; }
  if (o.align) f.counterAxisAlignItems = o.align;
  if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wrapGap == null ? f.itemSpacing : o.wrapGap; }
  if (o.shadow) f.effects = o.shadow;
  f.clipsContent = !!o.clip;
  if (o.name) f.name = o.name;
  return f;
}
const colW = (n, gap, total) => Math.floor(((total || CW) - gap * (n - 1)) / n);
function T(str, size, style, color, o) {
  o = o || {};
  const t = figma.createText();
  const set = o.brand ? BRAND[FILM.id] : FONT;
  t.fontName = set[style || 'Regular'] || FONT['Regular'];
  t.characters = String(str);
  t.fontSize = size || 18;
  t.fills = solid(color || K.text, o.opacity == null ? 1 : o.opacity);
  t.lineHeight = { unit: 'PERCENT', value: o.lh || (size >= 40 ? 106 : 150) };
  if (size >= 32) t.letterSpacing = { unit: 'PERCENT', value: -3 };
  if (o.ls != null) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.upper) t.textCase = 'UPPER';
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.w) { t.resize(o.w, Math.max(1, t.height)); t.textAutoResize = 'HEIGHT'; }
  if (o.link) { try { t.hyperlink = { type: 'URL', value: o.link }; t.textDecoration = 'UNDERLINE'; } catch (e) { /* ignore */ } }
  return t;
}
function add(parent) { for (let i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]); return parent; }
function pill(txt, fill, color, o) {
  o = o || {};
  const p = AL('HORIZONTAL', { pad: [o.py || 8, o.px || 16], radius: 999, fill, opacity: o.opacity, align: 'CENTER', stroke: o.stroke, strokeOpacity: o.strokeOpacity });
  p.appendChild(T(txt, o.size || 14, o.style || 'Semi Bold', color, { ls: o.ls, upper: o.upper }));
  return p;
}
function card(w, o) {
  o = o || {};
  return AL('VERTICAL', { w, pad: o.pad == null ? 40 : o.pad, gap: o.gap == null ? 16 : o.gap, radius: o.radius == null ? 24 : o.radius, fill: o.fill || K.card, stroke: o.stroke || K.line, shadow: o.shadow, name: o.name });
}
function equalize(row) {
  let h = 0;
  row.children.forEach((c) => { h = Math.max(h, c.height); });
  row.children.forEach((c) => { if (c.type === 'FRAME' && c.layoutMode === 'VERTICAL') { c.primaryAxisSizingMode = 'FIXED'; c.resize(c.width, h); } });
}
function equalizeRows(grid, cols) {
  const kids = grid.children;
  for (let r = 0; r < kids.length; r += cols) {
    let h = 0; for (let k = r; k < Math.min(r + cols, kids.length); k++) h = Math.max(h, kids[k].height);
    for (let k = r; k < Math.min(r + cols, kids.length); k++) { kids[k].primaryAxisSizingMode = 'FIXED'; kids[k].resize(kids[k].width, h); }
  }
}
function glow(parent, size, color, x, y, opacity, blur) {
  const g = figma.createEllipse(); g.resize(size, size); g.fills = solid(color, opacity);
  g.effects = [{ type: 'LAYER_BLUR', radius: blur || 300, visible: true }];
  parent.insertChild(0, g); g.layoutPositioning = 'ABSOLUTE'; g.x = x; g.y = y;
  return g;
}
function rect(w, h, fill, r, opacity) { const n = figma.createRectangle(); n.resize(w, h); n.fills = typeof fill === 'string' ? solid(fill, opacity == null ? 1 : opacity) : fill; if (r) n.cornerRadius = r; return n; }
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');

// ---------- stills (dragged-in PNGs named <film>-s<n>) + optional YouTube thumbnail ----------
const STILLS = {};
async function indexStills() {
  try { if (figma.loadAllPagesAsync) await figma.loadAllPagesAsync(); } catch (e) { /* single page */ }
  for (const page of figma.root.children) {
    if (/case study$/.test(page.name)) continue;
    page.findAll((n) => /^[a-z0-9_]+-s\d+(\.(png|jpe?g))?$/i.test(n.name || '')).forEach((n) => { STILLS[n.name.toLowerCase().replace(/\.(png|jpe?g)$/, '')] = n; });
  }
}
async function stillFill(key) {
  const n = STILLS[key];
  if (!n) return null;
  try {
    const paint = (n.fills || []).find && n.fills.find((p) => p.type === 'IMAGE');
    if (paint) return [{ type: 'IMAGE', imageHash: paint.imageHash, scaleMode: 'FILL' }];
    const bytes = await n.exportAsync({ format: 'PNG', constraint: { type: 'WIDTH', value: 1600 } });
    return [{ type: 'IMAGE', imageHash: figma.createImage(bytes).hash, scaleMode: 'FILL' }];
  } catch (e) { return null; }
}
function ytId(url) { const m = String(url || '').match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }
async function ytThumb(url) {
  const id = ytId(url); if (!id) return null;
  for (const u of ['https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg', 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg']) {
    try { const im = await figma.createImageAsync(u); return [{ type: 'IMAGE', imageHash: im.hash, scaleMode: 'FILL' }]; } catch (e) { /* next */ }
  }
  return null;
}

function playButton(size) {
  const f = figma.createFrame(); f.resize(size, size); f.cornerRadius = size / 2; f.fills = solid(K.white, 0.92); f.effects = shadow(0.35, 12, 40); f.name = 'Play';
  const v = figma.createVector(); const s = size;
  v.vectorPaths = [{ windingRule: 'NONZERO', data: 'M ' + s * 0.41 + ' ' + s * 0.3 + ' L ' + s * 0.72 + ' ' + s * 0.5 + ' L ' + s * 0.41 + ' ' + s * 0.7 + ' Z' }];
  v.fills = solid('#111111'); f.appendChild(v);
  return f;
}
const missing = [];
async function media(w, key, o) {
  o = o || {};
  const h = Math.round(w * 9 / 16);
  const f = figma.createFrame(); f.resize(w, h); f.cornerRadius = o.radius == null ? 16 : o.radius; f.clipsContent = true; f.name = key + ' frame';
  let fills = await stillFill(key);
  if (!fills && o.yt) fills = await ytThumb(FILM.url);
  if (fills) f.fills = fills;
  else {
    missing.push(key);
    f.fills = grad([K.accent2, K.accent], 'd');
    const t = T('Drop ' + key + '.png here', Math.max(14, Math.round(w / 34)), 'Semi Bold', '#FFFFFF', { opacity: 0.85, align: 'CENTER', w: w - 40 });
    f.appendChild(t); t.x = 20; t.y = (h - t.height) / 2;
  }
  f.strokes = solid(K.light ? '#000000' : '#FFFFFF', 0.08); f.strokeWeight = 1;
  if (o.play) { const p = playButton(Math.round(h * 0.16)); f.appendChild(p); p.x = (w - p.width) / 2; p.y = (h - p.height) / 2; }
  return f;
}

// ---------- section scaffolding ----------
let ROOT;
function section(name, fill, o) {
  o = o || {};
  const s = AL('VERTICAL', { w: W, pad: [o.pt == null ? 140 : o.pt, PAD, o.pb == null ? 140 : o.pb, PAD], gap: o.gap == null ? 56 : o.gap, fill: fill || K.bg, clip: o.clip, name });
  ROOT.appendChild(s);
  return s;
}
function header(s, eyebrow, title, intro) {
  const h = AL('VERTICAL', { w: CW, gap: 20 });
  h.appendChild(T(eyebrow, 15, 'Semi Bold', K.accent, { upper: true, ls: 14 }));
  h.appendChild(T(title, 64, 'Bold', K.text, { w: 1300, brand: true }));
  if (intro) h.appendChild(T(intro, 22, 'Regular', K.soft, { w: 1100 }));
  s.appendChild(h);
}
function meta(items, w) {
  const row = AL('HORIZONTAL', { w, gap: 0, pad: [28, 0] });
  row.strokes = solid(K.text, 0.14); row.strokeTopWeight = 1; row.strokeBottomWeight = 1; row.strokeLeftWeight = 0; row.strokeRightWeight = 0;
  items.forEach(([k, val]) => { const c = AL('VERTICAL', { w: Math.floor(w / items.length), gap: 8 }); add(c, T(k, 13, 'Semi Bold', K.accent, { upper: true, ls: 12 }), T(val, 19, 'Semi Bold', K.text, { w: Math.floor(w / items.length) - 24 })); row.appendChild(c); });
  return row;
}
function jennay(size, color) {
  const t = T(STUDIO + '.', size, 'Extra Bold', color || K.text, { brand: true, lh: 100 });
  t.setRangeFills(STUDIO.length, STUDIO.length + 1, solid(K.accent));
  return t;
}
function curve(w, name, pts, use) {
  const c = card(w, { pad: 32, gap: 14 });
  const box = 180, gw = w - 64;
  const g = figma.createFrame(); g.resize(gw, box + 40); g.fills = []; g.clipsContent = false; g.name = 'Curve';
  const base = rect(gw, 1, K.text, 0, 0.15); g.appendChild(base); base.y = box + 20;
  const top = rect(gw, 1, K.text, 0, 0.08); g.appendChild(top); top.y = 20;
  const v = figma.createVector();
  v.vectorPaths = [{ windingRule: 'NONE', data: pts.map(([x, y], i) => (i ? 'L ' : 'M ') + (x * gw).toFixed(1) + ' ' + (20 + box - y * box).toFixed(1)).join(' ') }];
  v.strokes = solid(K.accent); v.strokeWeight = 4; v.strokeCap = 'ROUND'; v.strokeJoin = 'ROUND'; v.fills = [];
  g.appendChild(v);
  add(c, g, T(name, 22, 'Bold', K.text, { brand: true }), T(use, 16, 'Regular', K.soft, { w: gw }));
  return c;
}
// spring response sampled from the same presets the films use
function springPts(mass, k, d) {
  const pts = []; let x = 0, v = 0; const dt = 1 / 60;
  for (let i = 0; i <= 60; i++) { pts.push([i / 60, x]); for (let s = 0; s < 4; s++) { const a = (-k * (x - 1) - d * v) / mass; v += a * dt / 4; x += v * dt / 4; } }
  return pts;
}

// =====================================================================================
async function buildFilm(f) {
  theme(f);
  const page = figma.createPage(); page.name = f.name + ' · case study';
  await figma.setCurrentPageAsync(page);
  ROOT = AL('VERTICAL', { w: W, fill: K.bg, name: f.name + ' · Behance case study' });
  page.appendChild(ROOT);
  const id = f.id.toLowerCase();

  // 01 COVER
  {
    const s = section('01 · Cover', grad([K.bg, K.bg2]), { pt: 150, pb: 130, gap: 40, clip: true });
    glow(s, 1000, K.accent, -250, -300, K.light ? 0.35 : 0.3, 360);
    glow(s, 900, K.accent2, 1250, 500, K.light ? 0.3 : 0.25, 360);
    const top = AL('HORIZONTAL', { w: CW, gap: 16, align: 'CENTER' });
    add(top, pill('SaaS product film', K.accent, K.onAccent, { size: 13 }), T(f.category, 18, 'Semi Bold', K.mute, { upper: true, ls: 12 }));
    s.appendChild(top);
    s.appendChild(T(f.name, 170, 'Extra Bold', K.text, { brand: true, lh: 94, ls: -4 }));
    s.appendChild(T(f.tagline, 34, 'Medium', K.soft, { w: 1300, brand: true }));
    const hero = await media(CW, id + '-s4', { radius: 28, play: true, yt: true });
    hero.effects = shadow(K.light ? 0.18 : 0.55, 40, 120);
    s.appendChild(hero);
    s.appendChild(meta([['Studio', STUDIO], ['Film', '0:60 · 16:9 · 1080p'], ['Deliverables', 'Script · Storyboard · Motion · Sound'], ['Built with', 'Remotion · React · Figma']], CW));
    if (f.youtube) s.appendChild(T('▶  Watch the film', 22, 'Semi Bold', K.accent, { link: f.youtube }));
  }

  // 02 BRIEF
  {
    const s = section('02 · Brief', K.bg2);
    header(s, 'The brief', 'One minute to make it click', f.brief.summary);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['Challenge', f.brief.challenge], ['Goal', f.brief.goal], ['Audience', f.brief.audience]].forEach(([k, t], i) => {
      const c = card(w, { pad: 40, gap: 16, fill: i === 1 ? K.card2 : K.card, stroke: i === 1 ? K.accent : K.line });
      add(c, T(k, 14, 'Semi Bold', K.accent, { upper: true, ls: 12 }), T(t, 21, 'Regular', K.text, { w: w - 80 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    const q = AL('VERTICAL', { w: CW, gap: 10, pad: [44, 52], radius: 28, fill: grad([K.accent, K.accent2], 'h') });
    add(q, T('Opening line', 14, 'Semi Bold', K.onAccent, { upper: true, ls: 12, opacity: 0.8 }), T('“' + f.vo[0].text + '”', 46, 'Bold', K.onAccent, { w: CW - 104, brand: true }));
    s.appendChild(q);
  }

  // 03 PROCESS
  {
    const s = section('03 · Process', K.bg);
    header(s, 'Process', 'From one sentence to a finished film', 'Everything in the film is timed on a 120 BPM grid, so picture, sound effects and voice-over land on the same beats.');
    const steps = [['01', 'Brief', 'One key message, one audience'], ['02', 'Script & VO', '9 lines, about 120 words'], ['03', 'Storyboard', '9 scenes on a 30-bar grid'], ['04', 'Styleframes', 'Brand colour, type, UI kit'], ['05', 'Animatic', 'Timed boards with temp VO'], ['06', 'Motion', 'Springs, UI demo, kinetic type'], ['07', 'Sound', 'Music bed, SFX, neural VO']];
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    const w = colW(steps.length, 16);
    steps.forEach(([n, t, d], i) => {
      const c = card(w, { pad: 24, gap: 10, fill: i === 2 ? K.card2 : K.card, stroke: i === 2 ? K.accent : K.line });
      add(c, T(n, 34, 'Bold', i === 2 ? K.accent : K.mute, { brand: true }), T(t, 20, 'Bold', K.text, { w: w - 48 }), T(d, 15, 'Regular', K.soft, { w: w - 48 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    s.appendChild(T('Four acts in sixty seconds', 28, 'Bold', K.text, { brand: true }));
    const arc = AL('HORIZONTAL', { w: CW, gap: 16 });
    [['Problem', '0:00–0:18', 'Name the pain the viewer already feels', K.danger], ['Solution', '0:18–0:48', 'Reveal the product, then three features', K.accent], ['Proof', '0:48–0:54', 'Numbers that make it believable', K.accent3], ['Call to action', '0:54–1:00', 'One clear next step, then the Jennay sign-off', K.accent2]]
      .forEach(([a, t, d, col]) => { const c = card(colW(4, 16), { pad: 28, gap: 8 }); add(c, rect(48, 6, col, 3), T(a, 24, 'Bold', K.text, { brand: true }), T(t, 15, 'Semi Bold', col), T(d, 16, 'Regular', K.soft, { w: colW(4, 16) - 56 })); arc.appendChild(c); });
    s.appendChild(arc); equalize(arc);
  }

  // 04 SCRIPT & TIMELINE
  {
    const s = section('04 · Script & timeline', K.bg2);
    header(s, 'Script & animatic timing', 'The story in nine beats', 'Scene lengths are locked to bars of music (1 bar = 2 s), so every cut lands on a downbeat.');
    const bar = AL('HORIZONTAL', { w: CW, gap: 4, name: 'Timeline' });
    const gaps = 4 * (f.scenes.length - 1);
    f.scenes.forEach((sc, i) => {
      const w = Math.floor((sc.t[1] - sc.t[0]) / 60 * (CW - gaps));
      const col = sc.act === 'Problem' ? K.danger : sc.act === 'Proof' ? K.accent3 : sc.act === 'Call to action' ? K.accent2 : K.accent;
      const seg = AL('VERTICAL', { w, gap: 6, pad: [18, 14], radius: 10, fill: col, opacity: 0.16, stroke: col, strokeOpacity: 0.6 });
      add(seg, T(String(i + 1).padStart(2, '0'), 20, 'Bold', col, { brand: true }), T(sc.name, 14, 'Semi Bold', K.text, { w: w - 28 }), T(mmss(sc.t[0]) + '–' + mmss(sc.t[1]), 12, 'Medium', K.soft));
      bar.appendChild(seg);
    });
    s.appendChild(bar); equalize(bar);
    const scr = card(CW, { pad: 48, gap: 18 });
    scr.appendChild(T('Voice-over · ' + f.voice, 14, 'Semi Bold', K.accent, { upper: true, ls: 12 }));
    f.vo.forEach((l) => {
      const r = AL('HORIZONTAL', { w: CW - 96, gap: 32, align: 'MIN' });
      add(r, T(mmss(l.t), 18, 'Semi Bold', K.mute, { w: 80 }), T(l.text, 24, 'Medium', K.text, { w: CW - 96 - 112 }));
      scr.appendChild(r);
    });
    s.appendChild(scr);
  }

  // 05 STORYBOARD
  {
    const s = section('05 · Storyboard', K.bg, { gap: 48 });
    header(s, 'Storyboard', 'Frame by frame', 'What we see, what we hear, how it moves and how it leaves. Every frame is a real still from the finished film.');
    const cols = 3, gap = 28, pw = colW(cols, gap);
    const grid = AL('HORIZONTAL', { w: CW, gap, wrap: true, wrapGap: 36 });
    for (let i = 0; i < f.scenes.length; i++) {
      const sc = f.scenes[i];
      const col = sc.act === 'Problem' ? K.danger : sc.act === 'Proof' ? K.accent3 : sc.act === 'Call to action' ? K.accent2 : K.accent;
      const p = card(pw, { pad: 22, gap: 14, radius: 22, name: 'Scene ' + (i + 1) });
      const head = AL('HORIZONTAL', { w: pw - 44, justify: 'SPACE_BETWEEN', align: 'CENTER' });
      add(head, T('SC ' + String(i + 1).padStart(2, '0') + '  ·  ' + sc.act, 15, 'Bold', K.text, { ls: 6, upper: true }), pill(mmss(sc.t[0]) + ' – ' + mmss(sc.t[1]), col, col, { size: 12, py: 5, px: 10, opacity: 0.15 }));
      p.appendChild(head);
      p.appendChild(await media(pw - 44, id + '-s' + (i + 1), { radius: 14 }));
      p.appendChild(T(sc.name, 24, 'Bold', K.text, { w: pw - 44, brand: true }));
      [['Visual', sc.visual], ['VO', sc.vo || '— music only —'], ['Motion', sc.motion], ['Sound', sc.sound], ['Transition', sc.transition]].forEach(([k, t]) => {
        const r = AL('VERTICAL', { w: pw - 44, gap: 2 });
        add(r, T(k, 11, 'Semi Bold', K.mute, { upper: true, ls: 10 }), T(t, 15, 'Regular', k === 'VO' ? K.text : K.soft, { w: pw - 44 }));
        p.appendChild(r);
      });
      grid.appendChild(p);
    }
    s.appendChild(grid); equalizeRows(grid, cols);
  }

  // 06 STYLEFRAMES & MOTION
  {
    const s = section('06 · Styleframes & motion', K.bg2);
    header(s, 'Styleframes & motion language', 'A brand built for motion', null);
    const pal = AL('HORIZONTAL', { w: CW, gap: 16 });
    const sw = colW(f.swatches.length, 16);
    f.swatches.forEach(([hex, name]) => { const c = AL('VERTICAL', { w: sw, gap: 10 }); const r = rect(sw, 170, hex, 18); r.strokes = solid(K.text, 0.1); r.strokeWeight = 1; add(c, r, T(name, 16, 'Semi Bold', K.text), T(hex.toUpperCase(), 14, 'Medium', K.mute)); pal.appendChild(c); });
    s.appendChild(pal);
    const two = AL('HORIZONTAL', { w: CW, gap: 24 });
    const tw = colW(2, 24);
    const type = card(tw, { pad: 40, gap: 12 });
    add(type, T('Typeface · ' + f.fontName, 14, 'Semi Bold', K.accent, { upper: true, ls: 12 }), T('Aa', 140, 'Extra Bold', K.text, { lh: 100, brand: true }), T(f.name + ' — ' + f.tagline, 26, 'Bold', K.text, { w: tw - 80, brand: true }), T('Hero words 230 px · headlines 76–104 px · UI 17–24 px · mono labels in JetBrains Mono', 16, 'Regular', K.soft, { w: tw - 80 }));
    const rules = card(tw, { pad: 40, gap: 14 });
    rules.appendChild(T('Motion rules', 14, 'Semi Bold', K.accent, { upper: true, ls: 12 }));
    [['Grid', '120 BPM: 1 beat = 15 frames, every cut on a bar'], ['Entrances', 'Springs, never linear: pop for chips, glide for cards, heavy for windows'], ['UI demo', 'Window tilts 22° → 0°, cursor on an arced path, prompt typed key by key'], ['Numbers', 'Tabular figures, count-ups over 2 beats'], ['Sound', 'Every key, click and pop has its own SFX; music ducks under the VO'], ['Sign-off', 'Jennay wordmark in the film’s own font and accent colour']].forEach(([k, t]) => {
      const r = AL('HORIZONTAL', { w: tw - 80, gap: 16 }); add(r, T(k, 16, 'Bold', K.text, { w: 110 }), T(t, 16, 'Regular', K.soft, { w: tw - 80 - 126 })); rules.appendChild(r);
    });
    add(two, type, rules); s.appendChild(two); equalize(two);
    const eases = AL('HORIZONTAL', { w: CW, gap: 24 });
    const ew = colW(3, 24);
    add(eases,
      curve(ew, 'Pop · chips & badges', springPts(0.7, 180, 12), 'Fast with a little overshoot for things that should feel tactile.'),
      curve(ew, 'Glide · cards & text', springPts(1, 90, 20), 'Soft settle for headlines, cards and rows.'),
      curve(ew, 'Heavy · app window', springPts(1.4, 70, 22), 'Slow, weighty landing for the product UI.'));
    s.appendChild(eases); equalize(eases);
  }

  // 07 FINAL CUT
  {
    const s = section('07 · Final cut', K.bg);
    header(s, 'Final cut', 'Frames from the film', 'The three feature scenes, as they appear in the finished 1080p film.');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const fw = colW(3, 24);
    for (const n of [5, 6, 7]) {
      const col = AL('VERTICAL', { w: fw, gap: 12 });
      add(col, await media(fw, id + '-s' + n, { radius: 18 }), T(f.scenes[n - 1].name, 18, 'Semi Bold', K.text, { brand: true }), T(mmss(f.scenes[n - 1].t[0]), 14, 'Medium', K.mute));
      row.appendChild(col);
    }
    s.appendChild(row);
    s.appendChild(T('What the film says in numbers', 28, 'Bold', K.text, { brand: true }));
    const stats = AL('HORIZONTAL', { w: CW, gap: 24 });
    const stw = colW(3, 24);
    f.proof.forEach(([n, l]) => { const c = card(stw, { pad: 40, gap: 8 }); add(c, T(n, 64, 'Extra Bold', K.accent, { brand: true }), T(l, 18, 'Medium', K.soft, { w: stw - 80 })); stats.appendChild(c); });
    s.appendChild(stats); equalize(stats);
    s.appendChild(T('Product, numbers and people in this film are fictional, created for this concept.', 15, 'Regular', K.mute));
  }

  // 08 THANK YOU
  {
    const s = section('08 · Thank you', grad([K.bg2, K.bg]), { pt: 200, pb: 160, gap: 30, clip: true });
    glow(s, 900, K.accent, 500, 150, K.light ? 0.3 : 0.28, 340);
    s.counterAxisAlignItems = 'CENTER';
    s.appendChild(T('Thanks for watching', 30, 'Semi Bold', K.mute, { align: 'CENTER', upper: true, ls: 16 }));
    s.appendChild(jennay(220));
    s.appendChild(T('Concept · Script · Storyboard · Motion · Sound', 24, 'Regular', K.soft, { align: 'CENTER', w: CW }));
  }
  return ROOT;
}

function notesCard(m, missingFonts) {
  const n = AL('VERTICAL', { w: 520, pad: 32, gap: 12, radius: 16, fill: '#FFF7CC', name: '_edit notes (delete before publishing)' });
  n.appendChild(T('Before you publish', 22, 'Bold', '#3B2F00', { w: 456 }));
  const mine = missing.filter((k) => k.indexOf(FILM.id.toLowerCase() + '-') === 0);
  n.appendChild(T(mine.length ? 'Stills not found (gradient placeholder used). Drag these PNGs into the file and run again: ' + mine.join(', ') : 'All storyboard stills were found.', 15, 'Medium', mine.length ? '#7A1F00' : '#14532D', { w: 456 }));
  if (missingFonts.length) n.appendChild(T('Font not available, Inter used instead: ' + missingFonts.join(', '), 15, 'Medium', '#7A1F00', { w: 456 }));
  n.appendChild(T('Export each section frame as PNG 2× and upload in order. Add the MP4 (or YouTube link) as a video module after the cover. Set the Behance background to ' + K.bg.toUpperCase() + ' and spacing to 0.', 15, 'Regular', '#3B2F00', { w: 456 }));
  figma.currentPage.appendChild(n); n.x = m.x - 600; n.y = m.y;
}

(async () => {
  const films = FILMS.filter((f) => !ONLY || f.id.toLowerCase() === ONLY.toLowerCase());
  if (!films.length) { print('No film matches ONLY = ' + ONLY); return; }
  const missingFonts = await loadFonts(films);
  await indexStills();
  let first = null;
  for (const f of films) {
    const m = await buildFilm(f);
    notesCard(m, missingFonts);
    if (!first) first = { m, page: figma.currentPage };
  }
  await figma.setCurrentPageAsync(first.page);
  figma.currentPage.selection = [first.m];
  figma.viewport.scrollAndZoomIntoView([first.m]);
  print('Built ' + films.length + ' case stud' + (films.length > 1 ? 'ies' : 'y') + (missing.length ? ' · ' + missing.length + ' still(s) missing, see the yellow notes' : ' · all stills found'));
})().catch((e) => print('Failed: ' + (e && e.message ? e.message : e)));
