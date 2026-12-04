// Project book: one two-page spread per project, in the order each lane shows them.
// Left page: why I did it, the result, and what I decided and why. Right page: the proof.
// Titles, metrics, tools and links come from lanes.mjs; case figures come from content.mjs.
// Every reason below is taken from the source named above its project, never written to fit.

export const bookLanes = {
  finance: ['treasurer', 'plan-went', 'aero-spend', 'p2p'],
  data: ['coca-cola', 'quadcore', 'plan-went', 'aero-spend', 'kalshi', 'factory-twin', 'simcore'],
  'supply-chain': ['aero-spend', 'factory-twin', 'p2p', 'bullwhip', 'first-flight', 'overhead', 'simcore'],
  ai: ['coca-cola', 'ragproof', 'autoappli', 'syllabusai'],
};

// What each lane's resume says it is seeking; printed on the cover.
export const seeking = { finance: 'Financial Analyst', data: 'Data Analyst', 'supply-chain': 'Supply Chain Analyst', ai: 'AI Engineer' };

// result: [figure, what it means], the finding to lead with when the site card's metric is only a count.
// ask: why the project exists. decisions: [what I decided, why]. limit: [heading, text], optional.
// proof: [file under book/img, alt text, caption]. figures: [label, value].
// chart: bars drawn from real figures when there is no picture (rows as in visuals.mjs).
export const spreads = {
  // Source: resume claims ledger (facts.md rows on the Club Council treasurer role, TJ-confirmed
  // 2026-10-20) and the Financial Analyst resume's two Treasurer bullets.
  treasurer: {
    ask: 'UW Bothell&rsquo;s Club Council allocates more than $200,000 a year across 95+ student organizations. As Treasurer I review each club&rsquo;s purchase request before it goes to the board for a vote.',
    decisions: [
      ['I check every line against its source document.', 'Each request is compared with its vendor quote, invoice or shopping cart for price, discount, tax and fee errors. Across about 60 requests, my corrections cover nearly 20% of the funds allocated so far this year and have saved more than $3,000.'],
      ['I present the requests to the board myself.', 'In October 2026 I presented seven requests totalling $6,711. The board approved all seven, two of them at amounts I had corrected.'],
      ['I built the check into the template.', 'The club budget template now carries an Excel check block that flags cap, total and lead-time problems, and a Python validator runs on each submission.'],
    ],
    figures: [['saved by my corrections so far this year', '$3,000+'], ['purchase requests reviewed so far this year', 'about 60'], ['requests approved by the board in October 2026, $6,711 in total', '7 of 7'], ['allocated a year across 95+ organizations', '$200K+']],
  },
  // Source: where-the-plan-went README (findings, How it works, The gates, enterprise tools).
  'plan-went': {
    ask: 'Every January, Lockheed Martin, Northrop Grumman, RTX and L3Harris publish a plan for the year. They update it three times and then report what happened. I wanted to know where the plan goes when it is missed, so I rebuilt seven years of plan, forecast and actual from their SEC filings.',
    decisions: [
      ['I kept the sentence behind every number I copied by hand.', 'Guidance and program charges are written in prose, so someone has to copy them. Each row carries the sentence it came from, and the build fails if that sentence is not in the filing word for word.'],
      ['I ran the same SQL in two places.', 'The pipeline runs on Databricks and on DuckDB on my laptop, and the two sets of tables are compared row by row.'],
      ['I tied the segments back to the company total first.', 'Segment sales less eliminations match consolidated sales within 1% for 39 company-years.'],
      ['I put the results in Excel as well.', 'The same numbers feed an Excel planning workbook, a memo and a dashboard, and the workbook&rsquo;s formulas are tested outside Excel.'],
    ],
    result: ['98%+', 'of each large profit miss was covered by program charges the company had already disclosed. There were four such misses in 10 company-years.'],
    limit: ['What I have not done', 'I mapped the model to OneStream, Deltek Costpoint and Dynamics 365 from vendor documentation. I have not operated those systems.'],
    proof: [['plan-pipeline.jpg', 'The Lakeflow pipeline for this project in a Databricks workspace', 'The pipeline in Databricks'],
      ['plan-dashboard.jpg', 'The Databricks dashboard built on the pipeline output', 'The dashboard built on its output']],
    figures: [['Company-years with a dollar profit plan', '10'], ['Missed plan by more than $300M', '4'],
      ['Share of each miss covered by named program charges', '98% or more'], ['Company-years where sales beat the January midpoint', '61%']],
  },
  // Source: aero-supplier-spend README (Findings, Scope, Method notes) and the portfolio card.
  'aero-spend': {
    ask: 'Who really gets paid to build U.S. military and NASA aerospace? Contract records list a parent company&rsquo;s units one at a time, so the biggest suppliers look smaller than they are. I pulled every transaction for five fiscal years and rolled the records up to parent companies.',
    decisions: [
      ['I built my own parent-company map.', 'USAspending records the parent as of each action, so Aerojet Rocketdyne only moves under L3Harris in FY2024. I applied today&rsquo;s owner to every year, and each subsidiary row cites a 10-K exhibit, a company announcement or the NSF list of federally funded research centers.'],
      ['I reconciled to the cent before analyzing anything.', '874,769 transactions match the totals USAspending publishes, as of the October 26, 2026 pull.'],
      ['I kept open-ended contracts in.', 'Contracts that agencies order against over time are 23.9% of NASA dollars. Leaving them out undercounts, and nothing warns you.'],
      ['I picked the definition that gave the smaller number.', 'Defining DoD aerospace by product code gives a higher top-five share than defining it by industry code, so I used the industry code.'],
    ],
    result: ['82%', 'of DoD aerospace dollars go to five parent companies. Read the supplier records one by one and the top five appear to hold 45%.'],
    limit: ['What it does not measure', 'The concentration figure describes one buyer&rsquo;s spending. It is a different thing from market share.'],
    proof: [['aero-rollup.png', 'Chart: top five supplier share of obligations. DoD 45% as reported and 82% rolled up to parent. NASA 37% and 44%.', 'Top five supplier share, as reported and rolled up to parent'],
      ['aero-not-competed.png', 'Chart: share of aerospace dollars that were not competed', 'Dollars that were not competed']],
    figures: [['DoD aerospace spend, FY2021 to FY2025', '$499.4B'], ['Lockheed Martin, as listed, then rolled up', '21%, then 43%'],
      ['Top five DoD suppliers, as listed', '45%'], ['Top five DoD suppliers, rolled up to parents', '82%'], ['DoD dollars not competed', '87%']],
  },
  // Source: p2p-match-audit README (results table, test row) and docs/data-quality.md.
  p2p: {
    ask: 'Before a supplier gets paid, the purchase order, the goods receipt and the invoice should agree. I wanted to see how often that held in a real company, so I audited a public log of one multinational&rsquo;s 2018 purchasing: 251,734 purchase-order items and 1,595,923 events.',
    decisions: [
      ['I matched on counts and dates and left the amounts alone.', 'The dataset&rsquo;s description says event values add up to the item&rsquo;s worth. They do not. Of 9,644 items with two or more invoices, only 6 have invoice values that sum to the item value.'],
      ['I checked the file against the publisher&rsquo;s own figures.', 'The original host was down, so the log came from a mirror, and a mirror can be altered. A script compares the parsed log with every figure the publisher states.'],
      ['I reported the control that worked.', 'Where the system requires the goods receipt first, 0 of 15,182 items were invoiced before it. That row sits in the results next to the failures.'],
      ['I planted bugs to test my own tests.', 'Nine deliberate mistakes, such as ignoring a reversed goods receipt, each have to turn the test suite red.'],
    ],
    limit: ['What the log cannot show', 'Values were anonymized by scaling, so I report counts and shares, never euros. The source does not name the ERP product, and I do not claim one.'],
    proof: [['p2p-audit.jpg', 'The live audit page: 5,000 real purchase-order items, 13 checks, 390 fail at least one', 'The audit running in a browser, tarangj.com/p2p-match-audit']],
    figures: [['PO items audited', '251,734'], ['Order raised after the invoice', '3,693 (1.47%)'],
      ['Same person recorded and cleared an invoice', '2,526 items, 15 people'], ['Items that fail at least one check', '7.21%']],
  },
  // Source: bullwhip-audit README (intro, Findings) and docs/method.md (Departures, Edge cases).
  bullwhip: {
    ask: 'The bullwhip effect says order swings grow at each step up a supply chain. A 2007 study by Cachon, Randall and Schmidt tested it on U.S. Census data. I reran their method on 34 years of retail, wholesale and manufacturing data, extended through 2025.',
    decisions: [
      ['I wrote down every place I departed from the paper.', 'The paper used 74 industries and I have 44, because FRED lacks several retail inventory series and I dropped aggregates that overlap.'],
      ['I made the profit margin a setting.', 'The paper used monthly Census margins and I did not have that table. Every result is run at 0, 15, 30 and 45% margin, so a reader can see how much the choice matters.'],
      ['I added a bootstrap interval to the paper&rsquo;s test.', 'Monthly growth rates are correlated from one month to the next, and a test that treats them as independent overstates its precision.'],
      ['I left broken cells broken.', 'For clothing stores in April 2020, two of the margin settings make imputed production negative, which cannot be logged. Those cells are recorded as undefined.'],
    ],
    result: ['0 of 96', 'ways of measuring it show most retail industries amplifying demand. For wholesale, 87 of 96 do.'],
    proof: [['bullwhip-split.png', 'Chart: industries that amplify demand with seasonality kept and with it removed', 'The same industries with seasonality kept and removed']],
    figures: [['Industries tested', '44'], ['Wholesale: ways of measuring where most industries amplify', '87 of 96'],
      ['Retail: ways of measuring where most industries amplify', '0 of 96'], ['Retail results that look like amplifying only after seasonality is removed', '82%']],
  },
  // Source: Brain first-flight hub (status, ledger, rules), its decision note on the explore redo,
  // and the concept note on the owner-field counting bug.
  'first-flight': {
    ask: 'Every new Boeing jet has to make a first flight, and flight-tracking history is public. I wanted to know whether counting first flights would show the production rate, so I compared my count with the deliveries Boeing reports.',
    decisions: [
      ['I wrote down what counts as a first flight before counting.', 'It is the first airborne leg, under a Boeing callsign, of an airframe never seen before, out of Renton or Paine Field, after a 30-day warm-up.'],
      ['I named the gaps.', '647 days were scanned and 28 are missing. The missing days are listed on the page.'],
      ['I kept unknowns out of the comparison.', '62 first flights out of Paine Field have no known type yet. They are shown on their own line.'],
      ['I compared over 20 months, not month by month.', 'A jet flies weeks before it is handed over, and a receiver can miss a flight, so the two counts should track over a year and will not match in any one month.'],
    ],
    limit: ['What I got wrong first', 'My first count treated any jet a database listed as Boeing-owned as a test aircraft. That removed delivered Southwest, United and American 737s, because databases keep the manufacturer as owner long after delivery. A second count, written from scratch without the pipeline&rsquo;s code, disagreed by 57 airframes. A jet is now classified by the callsign it flies under.'],
    result: ['81%', 'of the 737 deliveries Boeing reported showed up as first flights I could see: 624 of 774 over 20 months.'],
    proof: [['first-flight-explore.jpg', 'A new Boeing jet over Paine Field in the 3D view, with its first-flight record', 'One jet&rsquo;s first-flight record in the 3D view, tarangj.com/first-flight'],
      ['first-flight-ledger.jpg', 'The ledger: first flights seen against Boeing reported deliveries for the 737, 767 and 777', 'The ledger']],
    figures: [['737 first flights seen, of deliveries reported', '624 of 774 (81%)'], ['767', '36 of 56'], ['777', '34 of 54'], ['Days of history scanned', '647']],
  },
  // Source: overhead README (intro, The numbers, How the stages are measured, Honesty rules).
  overhead: {
    ask: 'Amazon builds its Leo satellites in Kirkland and SpaceX builds Starlink in Redmond, both a short drive from the UW Bothell campus. I wanted to watch each constellation as a production line: factory, launch, orbit raising, on station, retired.',
    decisions: [
      ['I let the data define the shells.', 'An operating shell is any altitude band that holds at least 3% of a fleet. The altitudes are not typed in.'],
      ['I defined each stage by a rule.', 'A satellite outside every shell counts as raising if it launched in the last 180 days, and as descending otherwise.'],
      ['I used Little&rsquo;s Law for time to raise.', 'It is the factory rule that time in a stage equals work in progress divided by throughput. Satellites raising divided by launches a day over 90 days gives about 20 days for Starlink. Amazon Leo had no launches in that window, so the page says the figure is undefined.'],
      ['I wrote down what the page does not know.', 'It says "last Amazon Leo launch in the catalog" and does not claim launches are paused. Public data does not say which building made which satellite.'],
    ],
    result: ['about 20 days', 'implied time for a Starlink satellite to climb from launch to its operating altitude, from counts of satellites in each stage.'],
    limit: ['What it does not model', 'Brightness. "Visible" means above 10 degrees, sunlit, with the sun at least 6 degrees below the horizon at campus.'],
    proof: [['overhead-orbit.jpg', 'Every active satellite around the Earth, colored by type', 'Every active satellite, tarangj.com/overhead'],
      ['overhead-line.jpg', 'The Line: Amazon Leo and Starlink stage counts from launched to decayed', 'Each constellation as a production line']],
    figures: [['Active satellites (Nov 8, 2026 run)', '16,896'], ['Amazon Leo payloads launched (Nov 7, 2026)', '398'], ['Starlink payloads launched (Nov 7, 2026)', '13,024']],
  },
  // Source: factory-twin README (intro, "Results on the synthetic factories", "What-if runs") and the resume
  // claims ledger rows "Factory twin (2026-12-03)". The Levy (2014) real-log trial stays out: its licence is
  // non-commercial and the ledger keeps it to interviews.
  'factory-twin': {
    ask: 'I wanted a model that builds itself from a production line&rsquo;s own event logs, so a planner can try a change before the real floor does. I built one and ran it on a synthetic week of 160 jobs.',
    decisions: [
      ['I replayed the logged week before trusting any what-if.', 'Over 30 seeded runs its lead time is off from the logs by a median of 7.9%, and it is low in 24 of the 30, so the error is a bias, not noise.'],
      ['I made the twin say where every number came from.', 'Each value is tagged as measured from the logs, worked out from them, or set by the user. For the week that is 9, 3 and 6.'],
      ['I made the synthetic logs with code that shares nothing with the simulator.', 'Otherwise the replay would only check the simulator against itself. A smaller case, 20 jobs through 3 stations, matches a hand calculation: mean lead time 57.5 minutes, 11 of 20 on time.'],
      ['I gave every figure a range.', 'Each what-if runs 30 times with different random stops, and the page shows the median with the 10th to 90th percentile.'],
    ],
    result: ['100% to 69%', 'on-time delivery when the same week of 160 jobs runs in lots of 10, median of 30 runs. Lead time goes from 2.4 to 21.8 hours.'],
    limit: ['What it cannot show', 'Whether it fits a real plant. The generator and the twin make the same assumptions (first come, first served, one machine a station, always open), so the synthetic results test the arithmetic, not the fit.'],
    proof: [['factory-floor.jpg', 'The 3D floor of the synthetic week: WELD named as the bottleneck at 84% of its open time, with every stored what-if listed beside it', 'The logged week replayed, tarangj.com/factory-twin-demo'],
      ['factory-lots.jpg', 'The same week in lots of 10 units: 68.8% finished on time', 'The same week in lots of 10']],
    figures: [['Jobs in the synthetic week', '160'], ['Replay error on lead time (median of 30 runs)', '7.9%'],
      ['Lead time in lots of 10, from 2.4&nbsp;h as logged', '21.8&nbsp;h'], ['Welder busy with a second welder, from 84%', '56%']],
  },
  // Source: simcore README (intro, "The risk set" table and "How to read it") and LIMITATIONS.md ("What this
  // is not"). Off the resume by TJ's choice (2026-12-03); in these books because the site lists it in both lanes.
  simcore: {
    ask: 'I wanted to see how much a satellite constellation&rsquo;s coverage suffers when satellites fail or a launch slips, as a range, not one number. I built an open-source simulator and ran it on 24 example satellites in 4 planes over the Pacific Northwest.',
    decisions: [
      ['I made every answer a range across seeded runs.', 'Each case runs 30 times, and every number traces back to the scenario file and the seed.'],
      ['I wrote each failure rule down.', 'A failure case kills its share of satellites for the year, never fewer than one, so 1 and 5 percent are the same study and the report says so.'],
      ['I read a tie as a finding, not a bug.', 'A plane 30 days late raises the longest gap about as much as one 180 days late, because one day without the plane is as bad as several. The length of the delay shows in coverage: 1.9% worse at 30 days, 11.3% at 180.'],
      ['I refused a combination that would have overcounted.', 'A year is simulated as 13 sampled days. A 12-hour station outage would land on one and count 28 times too heavily, so the loader refuses it and the outage runs on its own day.'],
    ],
    result: ['200 to 308 min', 'the longest a point in the region goes without a satellite overhead, once one of the 4 planes launches late.'],
    limit: ['What it cannot show', 'It is not a flight-safety tool and is not checked against a flown constellation; coverage is checked against hand calculations and slower independent code.'],
    proof: [['simcore-globe.jpg', 'The globe with the example constellation over the Pacific Northwest, the longest gap of 3 h 20 min, and every stored case listed by its longest gap', 'A day of the example with the Bothell station out for 12 hours, tarangj.com/simcore']],
    figures: [['Satellites in the example (Walker 24/4/1 at 550 km)', '24'], ['Seeded runs per case', '30'],
      ['Region in view: as designed, a plane 180 days late', '26.2%, 23.2%'], ['Longest wait at the Bothell station: as designed, a plane late', '9 min, 175 min']],
  },
  // Source: content.mjs case "kalshi".
  kalshi: {
    ask: 'Kalshi runs markets on day-ahead temperatures. I built a forecasting model for 7 U.S. cities to see whether it could beat the market&rsquo;s prices.',
    decisions: [
      ['I did not take my first result at face value.', 'The first paper backtest returned 7.7%. I scored calibration with the Brier score before treating that as evidence the model works.'],
      ['I scored it where the market was unsure.', 'On the 1,216 contested markets out of 4,433 settled, the market scores 0.2114 and my model 0.3047. Lower is better, so the market wins.'],
      ['I have a rule for when real money goes in.', 'It has not been met, so none has been traded. The paper return is -3.37% on 212 picks.'],
    ],
    result: ['0.2114', 'is the market&rsquo;s error score on the contested markets, against 0.3047 for my model. Lower is better, so I did not trade.'],
  },
  // Source: content.mjs case "coca-cola", plus TJ on 2026-11-26 for how the request runs now and
  // where the tool is. The picture is an illustration; the case note says so.
  'coca-cola': {
    ask: 'A recurring analytical request took a four-person team about three days to pull by hand. I interviewed 10 of the people who relied on it, then built an internal tool to replace the manual pull.',
    decisions: [
      ['I started with the users and their business questions.', 'I interviewed 10 of the people who relied on the request before I built a path to the answers. The use case defined how the tool could be useful, and the logic was built on that.'],
      ['I kept the model away from the arithmetic.', 'Azure OpenAI plans the query. Plain Python computes every figure over a 25 to 30 million row backend, and the model&rsquo;s output is schema validated first.'],
      ['I made the tool stop when two systems disagree.', 'More than 50 reconciliation checks run across Excel, Power BI and Python. On a mismatch the run halts and reports it. The checks caught nine.'],
      ['I chased a discrepancy that kept recurring.', 'It traced to the order in which figures were rounded. I wrote the calculation standard the team adopted.'],
    ],
    result: ['4 people, 3 days', 'is what the request used to take. People now run it themselves, with no manual pull unless the request is a special one.'],
    limit: ['Where it is now', 'About 50 people use it directly. The team still uses it, and it is being scaled to cover all 200 markets.'],
  },
  // Source: content.mjs case "quadcore".
  quadcore: {
    ask: 'Quadcore runs a fintech payments platform, and I was its Operations Improvement Analyst from October 2025 to May 2026. I started by mapping the platform with the people who operate it.',
    decisions: [
      ['I traced the tickets to their source.', 'About 70% of support tickets came from a single crash path.'],
      ['I took the fixes to the product lead.', 'There were two, two-factor authentication and the bank connection. The product lead accepted them and built them. Tickets fell from about 100 to 40, and resolution time went from 2 to 4 days to 24 hours.'],
      ['I replaced a manual weekly reporting cycle.', 'It became automated SQL and Power BI feeds behind four Tableau dashboards.'],
    ],
  },
  // Source: content.mjs case "retail-sql".
  'retail-sql': {
    ask: 'A SQL study on practice data: a six-table retail schema seeded with 620 orders and $112,344 in sales. The question was which customers the store depends on.',
    decisions: [
      ['I segmented buyers by how often they come back.', 'Then I compared each group&rsquo;s share of buyers with its share of revenue. Loyal customers, with four or more orders, are 63 of 189 buyers and 54.4% of revenue.'],
      ['I reran my own query and corrected the write-up.', 'An earlier README understated the loyal group. A rerun on the repository&rsquo;s seed data on Oct 24, 2026 did not reproduce its shares, so the rerun figures replaced them.'],
    ],
  },
  // Source: ragproof README ("Why evals", benchmark tables and notes, leaderboard), read 2026-11-26.
  ragproof: {
    ask: 'When an AI system that answers from documents gets something wrong, the cause is often that it fetched the wrong passages. I built an open-source harness that scores retrieval, so a regression shows up as a number.',
    decisions: [
      ['I benchmarked on a public dataset.', 'BEIR SciFact has 5,183 documents and 300 test queries, and anyone can rerun the numbers.'],
      ['I labeled my weak baseline as weak.', 'BM25 scores 0.560 here, but it is untuned. The README says a tuned one scores about 0.66.'],
      ['I printed a result I did not expect.', 'On SciFact, dense retrieval alone (0.720) beat hybrid (0.609). The table shows it as it came out.'],
      ['I put the benchmark on a schedule.', 'A GitHub Action scores the most-downloaded small embedding models each month.'],
    ],
    result: ['0.720', 'retrieval score (nDCG@10) for a small dense model on a public benchmark, against 0.560 for keyword search.'],
    chart: { title: 'ragproof / BEIR SciFact', label: 'nDCG@10 on BEIR SciFact: dense bge-small 0.720, hybrid fusion 0.609, untuned BM25 0.560',
      rows: [['Dense (bge-small)', 0.720, 0.8, '0.720'], ['Hybrid fusion', 0.609, 0.8, '0.609', true], ['BM25, untuned', 0.560, 0.8, '0.560', true]],
      cap: 'nDCG@10, higher is better. 5,183 documents, 300 test queries.' },
  },
  // Source: resume claims ledger (facts.md rows on AutoAppli) and the AutoAppli hub's honest-scope note.
  autoappli: {
    ask: 'A job search is a pipeline, and most students cannot see where theirs is leaking. I built AutoAppli to find roles, tailor a resume and track every application on a board. I recruited about 400 students to test it, and they used it each week.',
    decisions: [
      ['I decided it would never apply for you.', 'It does not submit applications or fill in forms. The user clicks apply on the company&rsquo;s own page, and the Chrome extension only reads a page to save the job.'],
      ['I made the match score explain itself.', 'The scorer shows its reasoning one dimension at a time.'],
      ['I checked the job boards against the live sites.', 'Jobs come from 11 applicant-tracking sources and 357 boards validated live.'],
    ],
    result: ['~400', 'students I recruited to test it, who used it each week'],
    figures: [['Students recruited as testers, weekly use', '~400'], ['Applicant-tracking sources', '11'], ['Job boards validated live', '357']],
  },
  // Source: resume claims ledger (facts.md rows on SyllabusAI) and the SyllabusAI hub (stack).
  syllabusai: {
    ask: 'A syllabus is full of deadlines that rarely make it into a calendar. I built SyllabusAI to turn one into dated calendar events, and ran it as a free tool from March to August 2026. About 300 people used it before I closed the project.',
    decisions: [
      ['I put every AI call through one wrapper.', 'Six study features use the Claude API, and the wrapper records usage for each request.'],
      ['I capped what one user could cost.', 'Each user has a ceiling on AI spend.'],
      ['I tested the database contract.', 'One of the 1,055 automated tests fails if the schema drifts from what the code expects.'],
      ['I exported to the calendars students already use.', 'Google Calendar, Apple Calendar, Outlook and .ics files.'],
    ],
    result: ['300', 'people used it before I closed the project in August 2026'],
    limit: ['Why I closed it', 'With the new AI updates there was little reason left for anyone to buy it. As a student, I would not have paid for it myself.'],
    figures: [['People who used it', '300'], ['Automated tests', '1,055'], ['AI features on the Claude API', '6'], ['Ran', 'March to August 2026']],
  },
};
