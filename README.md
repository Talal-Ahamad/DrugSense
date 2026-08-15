# DrugSense

### Predicting Anti-Cancer Drug Response Using Biomarker-Based Machine Learning

DrugSense is a **machine learning-based decision-support system** designed to predict whether a patient is likely to **respond or develop resistance to a specific anti-cancer drug** based on molecular biomarker data.

The system aims to support **precision oncology** by using biomarkers such as gene expression profiles, somatic mutations, and protein expression levels to generate an interpretable drug-response prediction before treatment begins.

> **Final Year Design Project — Bachelors of Science in Software Engineering (2023–2027)**
> Faculty of Computing and Information Technology
> University of the Punjab, Lahore

---

## 📌 Project Overview

Cancer treatment often involves a trial-and-error approach when selecting anti-cancer medications. A drug that works effectively for one patient may provide little or no benefit to another patient and may expose them to unnecessary toxicity and treatment delays.

DrugSense addresses this problem by applying **supervised machine learning to pharmacogenomic data**. The system learns patterns between molecular biomarker profiles and documented drug-response outcomes and uses these patterns to predict the likely response of a new patient to a selected anti-cancer drug.

A key focus of DrugSense is **interpretability**. Instead of producing a prediction as an unexplained black-box output, the system uses explainability techniques such as **SHAP** to identify the biomarkers that contributed most strongly to each prediction.

The overall goal is to provide a lightweight, interpretable tool that can support clinicians and researchers in personalized treatment decision-making.

---

## 🎯 Objectives

The main objectives of DrugSense are:

* Acquire and preprocess publicly available pharmacogenomic datasets 
* Perform exploratory data analysis and biomarker feature selection.
* Identify gene expression, mutation, and protein features associated with drug response.
* Design, train, and compare multiple supervised machine learning models.
* Evaluate models using appropriate classification metrics and cross-validation.
* Incorporate **SHAP-based model interpretability**.
* Develop a **REST API** for serving drug-response predictions.
* Build a **clinician-facing web dashboard** for entering or uploading biomarker data.
* Provide response/resistance predictions together with supporting explanations.
* Validate the final model using a held-out test set or independent cohort.

These objectives are based on the approved project proposal.

---

## 🧬 System Architecture

DrugSense is organized as a pipeline consisting of several major modules:

```text
                    ┌──────────────────────────┐
                    │ Public Pharmacogenomic   │
                    │       Datasets           │
                    │                          │
                    │                          │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │ Data Ingestion &         │
                    │ Preprocessing            │
                    │                          |
                    │ • Missing Values         │
                    │ • Normalization          │
                    │ • Encoding               │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │ Feature Engineering &    │
                    │ Biomarker Selection      │
                    │                          │
                    │ • Statistical Tests      │
                    │ • Correlation Filtering  │
                    │ • Feature Importance     │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │ Model Training &         │
                    │ Evaluation               │
                    │                          │
                    │ • Random Forest          │
                    │ • XGBoost                │
                    │ • Neural Networks        │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────┴─────────────┐
                    │                          │
                    ▼                          ▼
          ┌──────────────────┐      ┌────────────────────┐
          │ Explainability   │      │ Prediction Model   │
          │                  │      │                    │
          │ SHAP Values      │      │ Response /         │
          │ Biomarker Impact │      │ Resistance         │
          └────────┬─────────┘      └──────────┬─────────┘
                   │                           │
                   └────────────┬──────────────┘
                                ▼
                    ┌──────────────────────────┐
                    │       REST API           │
                    │      FastAPI / Flask     │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │   Clinician Dashboard    │
                    │        React.js          │
                    │                          │
                    │ • Biomarker Input/Upload │
                    │ • Prediction             │
                    │ • Confidence Score       │
                    │ • Biomarker Explanation  │
                    └──────────────────────────┘
```

The proposed system architecture consists of data ingestion and preprocessing, feature engineering and selection, model training and evaluation, explainability, a prediction API, and a clinician-facing frontend dashboard.

---

## 🔬 Core Modules

### 1. Data Ingestion & Preprocessing

This module collects biomarker data from publicly available pharmacogenomic sources.

It handles:

* Gene expression data
* Mutation status
* Protein expression levels
* Missing values
* Feature normalization
* Categorical variable encoding

---

### 2. Feature Engineering & Biomarker Selection

Pharmacogenomic datasets can contain a very large number of molecular features. This module reduces dimensionality and identifies biomarkers that are most relevant to drug response.

Planned techniques include:

* Statistical feature selection
* Correlation filtering
* Embedded feature-importance methods

---

### 3. Model Training & Evaluation

Multiple supervised classification algorithms will be trained and compared.

The proposed models include:

* **Random Forest**
* **XGBoost**
* **Neural Networks**

Models will be evaluated through cross-validation and standard classification metrics.

---

### 4. Explainability

DrugSense places particular emphasis on model interpretability.

The system will use **SHAP (SHapley Additive exPlanations)** or comparable techniques to determine which biomarkers contributed most strongly to an individual prediction.

This allows the system to present:

* Predicted response/resistance
* Confidence score
* Important contributing biomarkers
* Direction/impact of biomarker contribution

The goal is to make predictions more transparent and understandable rather than treating the model as a black box.

---

### 5. Prediction API

A REST API will provide an interface between the trained machine learning model and the frontend application.

The API will accept a patient's biomarker profile and return:

```json
{
  "prediction": "Response",
  "confidence": 0.87,
  "explanation": {
    "top_biomarkers": []
  }
}
```

> The exact API response structure may evolve during implementation.

The proposal identifies **FastAPI / Flask** as the planned backend technologies.

---

### 6. Clinician Dashboard

The frontend will provide a clinician-facing interface through which biomarker information can be:

* Entered manually
* Uploaded as a file
* Submitted for prediction
* Visualized alongside the prediction
* Examined through biomarker-level explanations

The proposed frontend technology is **React.js**.

---

## 📊 Evaluation Metrics

The final model will be evaluated using standard classification metrics, including:

* Accuracy
* Precision
* Recall
* F1-Score
* ROC-AUC

The project will also use cross-validation during model development and a held-out test set or independent cohort for final validation.

---

## 🗃️ Data Sources

The project proposes using publicly available pharmacogenomic datasets.

|   |
| - |

## 🛠️ Technology Stack

### Machine Learning / Data Science

* Python
* Pandas
* NumPy
* Scikit-learn
* XGBoost
* TensorFlow / Keras
* SHAP

### Backend

* FastAPI / Flask
* REST API

### Frontend

* React.js

### Database

* MySQL / MongoDB

### Development & MLOps

* Git
* GitHub
* Docker
* Jupyter Notebook
* Postman
* MLflow

---

## 📁 Proposed Repository Structure

```text
DrugSense/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
│
├── ml/
│   ├── data/
│   ├── notebooks/
│   ├── preprocessing/
│   ├── feature_engineering/
│   ├── models/
│   ├── evaluation/
│   └── explainability/
│
├── data/
│   └── README.md
│
├── docs/
│
├── tests/
│
├── .gitignore
├── docker-compose.yml
├── README.md
└── LICENSE
```

> The repository structure may change as development progresses.

---

## 🔄 Development Methodology

DrugSense will be developed using the **Agile Scrum methodology**.

Development will be organized into **two-week sprints**, with each sprint targeting specific deliverables.

The project workflow includes:

* Sprint Planning
* Daily Standups
* Sprint Review / Demo
* Sprint Retrospective
* Product Backlog Management

The backlog will contain data science, machine learning, backend, frontend, testing, and documentation tasks.

---

## 👥 Team

| Member                     | Roll Number |   |
| -------------------------- | ----------- | - |
| **Talal Ahmad Cheema**     | BSEF23M044  |   |
| **Abdur Rehman Munir**     | BSEF23M047  |   |
| **Mohsin Kamal**           | BSEF23M041  |   |
| **Muhammad Hayyat khalid** | BSEF23M045  |   |

### Supervisor

**Dr. Mufassra Naz**
Assistant Professor
Faculty of Computing and Information Technology
University of the Punjab, Lahore

The team roles and responsibilities are defined in the project proposal.

---

## 💡 Project Motivation

DrugSense is motivated by the need to reduce ineffective treatment cycles and support more personalized approaches to cancer treatment.

By combining pharmacogenomic data, machine learning, and explainable AI, the project aims to provide a system that can help transform complex molecular data into an understandable drug-response prediction.

The long-term vision is to support the shift toward **precision oncology**, where treatment decisions can be informed by the biological characteristics of an individual patient's cancer.

---

## 🚀 Potential Applications

DrugSense is intended as a decision-support and research-oriented system with potential applications in:

* Oncology clinics
* Diagnostic laboratories
* Research institutions
* Hospital information systems
* Precision medicine workflows

Potential commercial models identified in the proposal include:

* Subscription-based SaaS
* Licensing the prediction engine
* Per-report biomarker analysis

---

## 📄 Project Information

**Project:** DrugSense
**Project Type:** Final Year Design Project (FYDP)
**Program:** BS Software Engineering
**Session:** 2023–2027
**Group:** BSEF23-11
**Institution:** University of the Punjab, Lahore
**Supervisor:** Dr. Mufassra Naz

---

## ⭐ Acknowledgement

This project is developed as part of the **Final Year Design Project (FYDP)** requirements for the Bachelor of Science in Software Engineering program at the **University of the Punjab, Lahore**.

---

## 📜 License

This repository is intended primarily for **academic and educational purposes** as part of the DrugSense Final Year Design Project.

A final license will be added as the project progresses and the team's repository policy is finalized.
