# Finance Tracker

Hey! so this is my finance tracker assignment. its a web app built with Next.js where you can track your expenses, income, and see some charts. i tried my best to make it look good and work properly on all screen sizes.

---

## what this app does

basically its a dashboard where you can:

- see your total balance, total spendings, and top 4 spending categories on the home page
- check all your transactions in a table with filters (filter by type, month, sort by date)
- add new transactions if you are logged in as Admin
- see spending breakdowns with charts (line chart, bar chart, doughnut chart)
- switch between Light, Dark, and System theme
- it is responsive on different screen sizes like phone, tablet, or desktop — it should work on all of them

---
 
## pages

**Home** — shows the main dashboard with cards and charts

**Transactions** — a table with all transactions. if you select Admin from the dropdown, you get an "Add Transaction" button that opens a form inside the blue header area

**Spending Categories** — more detailed charts and breakdown of where the money is going

---

## how to run it

first make sure you have **Node.js** installed (v18 or above should be fine). this project uses `bun` as the package manager but `npm` works too.

**step 1 — clone or unzip the project**

if you got a zip file, just extract it somewhere. if its a git repo:
```bash
git clone https://github.com/Aman67if/Finance-tracker.git
cd assignment
```

**step 2 — install dependencies**

using bun (recommended: because this runtime is better - IMO):
```bash
bun install
```

or if you dont have bun, npm should works fine:
```bash
npm install
```

**step 3 — start the dev server**

```bash
bun --bun next dev
```

or use webpack bundler if turbopack throwing errors:
```bash
bun --bun next dev --webpack
```

or with npm:
```bash
npm run dev
```

**step 4 — open in browser**

go to `http://localhost:3000`

---

## build for production

```bash
bun run build
bun start
```

---

## folder structure

```
assignment/
├── app/
│   ├── layout.tsx              # main layout, sidebar + navbar live here
│   ├── page.tsx                # home page
│   ├── globals.css             # global styles and theme CSS variables
│   ├── transactions/
│   │   └── page.tsx            # transactions page with the add form
│   └── spending-categories/
│       └── page.tsx            # spending categories page
│
├── components/
│   ├── Sidebar.tsx             # sidebar nav
│   ├── Navbar.tsx              # top bar with role/theme dropdowns
│   ├── Dashboard.tsx           # home page content
│   ├── SpendingCard.tsx        # the 3 cards at the top of home
│   ├── Table.tsx               # reusable table with search and filters
│   ├── Card.tsx                # small stat card used in spending categories file
│   ├── CategoryTemplate.tsx    # the progress bar rows in category trends
│   ├── LineChart.tsx           # line chart (Chart.js: react-chartjs-2)
│   ├── BarChart.tsx            # bar chart (Chart.js: react-chartjs-2)
│   └── DoughnutChart.tsx       # doughnut chart (Chart.js: react-chartjs-2)
│
├── constants/
│   ├── Interface.ts            # TypeScript types/interfaces
│   └── TransactionData.ts      # default hardcoded transaction data
│
└── context/
    └── Context.tsx             # global state (React Context API)
```

---

## how i approached making it responsive

so at first i designed the whole app in a copy (taken design reference from the web as i dont have knowledge with it) then made the whole app for larger screens first (I know the better approach should be mobile first but i like this desktop approach first) and then tried to make it responsive, but (As desktop first approach should be like) everything was fixed widths and it looked broken on smaller screens. here is what i did:

**sidebar** — on desktop it stays fixed on the left side (224px wide). on screens smaller than 1024px it hides and you get a hamburger button in the navbar. clicking that slides the sidebar in from the left as an overlay. clicking outside or on a nav link closes it.

**breakpoints** — i used `lg` (1024px) as the main breakpoint for switching between mobile and desktop layouts. i chose `lg` instead of `md` because the sidebar takes space and at `md` everything was too cramped.

**cards** — the spending cards use CSS grid. on mobile they stack vertically, on desktop they go in a row using `grid-cols-[1fr_2.5fr_1fr]` (i used fractional columns instead of any other column grid values because that was causing overflow issues at certain widths).

**charts** — the line chart and bar chart fill their container using `h-full` + `flex-1 min-h-0`. the doughnut chart was tricky, i gave it an explicit sized wrapper (`h-56 w-56`) so Chart.js always has a real pixel size to work with — without that it was either invisible or overflowing (That was hectic and took me long time to find and write the fix ---AHHH MOMENT).

**text sizing** — used `clamp()` for the big spending number so it scales smoothly between viewport sizes instead of jumping. also added `xl:` breakpoints for larger screens so cards dont look empty.

---

## theme switching

there are three options: Light, Dark, System.

the way it works is pretty simple — i set up CSS custom properties (variables) in `globals.css` for things like `--bg-card`, `--text-primary`, `--border` etc.

when you pick **Light** → i put `data-theme="light"` on the `<html>` element
when you pick **Dark** → i put `data-theme="dark"` on it
when you pick **System** → i remove the attribute so the CSS `@media (prefers-color-scheme: dark)` takes over automatically

all components use these variables in inline styles like `style={{ backgroundColor: "var(--bg-card)" }}` so they all change at once when the theme switches.

the selected theme gets saved to `localStorage` so it remembers your choice after reload.

---

## add transaction feature

this only shows up when you select **Admin** from the role dropdown in the navbar.

clicking the button expands the blue header card to reveal a form with:
- Category (text input)
- Date (date picker)
- Amount (number input)
- Type (dropdown — Expense or Income)

when you click submit it validates that all fields are filled and amount is more than 0. if not, it shows an error. if everything looks good it adds the transaction, sorts all transactions by date (newest first), and collapses the form back.

the transactions are saved to `localStorage` so they stay there even after you close the tab and come back.

---

## tech used

- **Next.js 16** with App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Chart.js + react-chartjs-2** for the charts
- **PrimeReact** for the dropdown components
- **React Context API** for global state management

---

## known issues / things i would improve

- the transaction data mixes with the base hardcoded data in localStorage so if the base data ever changes, old localStorage entries could conflict. a proper fix would be a backend/database (BTW - I'll fix it as soon as possible)
- no edit or delete for transactions yet (Little hectic to write the logic for editing or deleting becuase its hardcoded data and not from backend, But will add that feature when i write the backend for it)
- the Add Transaction form doesnt have an option to pick from any set of existing categories, you have to type it manually
- charts dont update in real time based on theme (the Chart.js grid colors are static)

---

thats pretty much it! let me know if something is broken or doesnt work as expected :)
