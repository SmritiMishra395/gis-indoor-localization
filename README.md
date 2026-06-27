# GIS-Driven Indoor Localization System

> A machine learning-powered indoor positioning system using WiFi signal fingerprinting — built during IoT internship at Integrated Big Data & IoT Lab.

## Overview

GPS doesn't work indoors. This system solves indoor positioning by mapping WiFi signal strength fingerprints from 520 access points to precise building, floor, and coordinate-level locations using machine learning.

## Key Results

| Metric | Score |
|--------|-------|
| Building Accuracy | 99.80% |
| Floor Accuracy | 99.62% |
| Longitude MAE | 2.94m |
| Latitude MAE | 2.33m |

## Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Recharts
- **ML Models:** Random Forest (champion), Logistic Regression, SVM, KNN, Decision Tree
- **Dataset:** UJIIndoorLoc — 21,048 samples, 520 APs, 3 buildings, 5 floors
- **Visualization:** Interactive floor plans with stable position markers

## Features

- **Home Dashboard** — Overview with pipeline diagram, champion model, and key metrics
- **Dataset Analysis** — EDA with CSV upload, sample distribution charts, RSSI histograms, data quality metrics
- **Model Performance** — Benchmark comparison across 5 classifiers with accuracy, MAE, and radar charts
- **Live Prediction** — Input RSSI vectors and get predicted building/floor/coordinates
- **Feature Importance** — Top 20 access points ranked by Random Forest Gini importance
- **Building & Floor View** — Interactive floor plan with stable position markers (zoom, hover, building/floor selection)

## Setup

```bash
npm install
npm run dev
# Visit http://localhost:5173
```

## Architecture

```
WiFi RSSI Scan (520 APs) → Preprocessing → Random Forest → Building + Floor + Coordinates
```

Built by **Smriti Mishra** — (https://www.linkedin.com/in/smriti-mishra-17a140302/)

