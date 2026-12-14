# #127 Major Salary Analysis (Intermediate)

Explore starting vs mid-career salary by college major, with a bar chart,
summary statistics, filters, and a degree ROI calculator.

## Features
- Embedded dataset of 20 majors across 8 categories
- Search, category filter, minimum mid-career filter, 4 sort modes
- Stats: count, average starting/mid-career, median mid-career, top major
- CSS bar chart + data table, empty states
- ROI calculator: degree cost vs modelled salary uplift, payback year

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only
(last ROI calculation is saved).

## Honest limits
- **Sample dataset:** all salary figures are invented for demonstration and
  labelled as sample in the UI. Not real labour-market data; do not use for
  career or admission decisions.
- ROI model is a simple linear start-to-mid-career ramp; it ignores taxes,
  inflation, unemployment risk and individual variation.

Built by MITHAIGHAR TOUFIQ
