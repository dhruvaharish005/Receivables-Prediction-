# Fintech Risk Sentinel

A professional dashboard for predicting payment delays in corporate receivables using Machine Learning.

## Overview
This application serves as a tool for financial analysts to forecast the likelihood and duration of invoice payment delays. It bridges the gap between raw data and actionable insights by providing not just a prediction, but a clear explanation of the risk factors involved.

## System Components
* **Machine Learning Model:** An XGBoost Regressor trained to identify patterns in payment behavior.
* **Explainable AI:** Integration of SHAP (SHapley Additive exPlanations) to provide transparency for every prediction.
* **Backend API:** A FastAPI server that handles data validation and model inference.
* **Frontend Interface:** A React-based dashboard designed for clean data entry and visualization.

## Technical Stack
* **Frontend:** React, Recharts, Lucide Icons.
* **Backend:** Python, FastAPI, Uvicorn, Pydantic.
* **Data Science:** XGBoost, SHAP, Pandas, Scikit-learn.
* **Connectivity:** Localtunnel for secure API exposure.

## Dataset Features
The model processes a comprehensive set of metadata from the receivables lifecycle:
* **Identification:** Customer ID, Country Code, and Invoice Number.
* **Financials:** Invoice Amount and Dispute Status.
* **Logistics:** Distribution Delay (the time taken for an invoice to reach the client).
* **Temporal:** Invoice Date, Due Date, and Paperless Date.

## How It Works
1. **Input:** The user enters invoice metadata into the React form.
2. **Transformation:** The backend extracts time-based features (Month and Day of Week) from the provided dates.
3. **Inference:** The data is passed to the XGBoost model to predict the number of days late.
4. **Explanation:** SHAP values are calculated to show exactly how much each input increased or decreased the risk.
5. **Visualization:** The results are rendered back to the frontend as a dynamic risk breakdown chart.

## Setup Instructions

### Backend Setup
1. Open the project in Google Colab or a local Python environment.
2. Install dependencies: `pip install fastapi uvicorn xgboost shap pandas`.
3. Run the FastAPI server script.
4. Expose the server via localtunnel: `npx localtunnel --port 8000`.

### Frontend Setup
1. Navigate to the frontend directory.
2. Install dependencies: `npm install`.
3. Update the `tunnelUrl` in `App.jsx` with your current localtunnel link.
4. Launch the application: `npm start`.