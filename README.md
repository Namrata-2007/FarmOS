

# 🌾 FarmOS

### AI-Powered Operating System for Modern Agriculture

<img src="./docs/banner.png" width="100%" />

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)
![Python](https://img.shields.io/badge/Python-AI-yellow)
![AWS](https://img.shields.io/badge/AWS-Cloud-orange)
![Docker](https://img.shields.io/badge/Docker-2496ED)

**One intelligent platform for crop health, irrigation, weather intelligence, yield prediction, market analytics, and AI-powered farming decisions.**

[🚀 Live Demo](#) • [📖 Documentation](#) • [🎥 Demo Video](#)

</div>

---

# 🌍 Overview

FarmOS is an **AI-first Agriculture Operating System** designed to empower farmers with intelligent decision-making.

Instead of switching between multiple applications for weather forecasts, crop disease detection, irrigation planning, market prices, and government schemes, FarmOS unifies everything into one powerful platform.

Using Artificial Intelligence, Computer Vision, Predictive Analytics, Cloud Computing, and IoT, FarmOS enables precision farming for the next generation of agriculture.

---

# 📸 Dashboard Preview


<img width="1911" height="836" alt="image" src="https://github.com/user-attachments/assets/1041ffad-682e-485f-8254-1e57bbc79992" />
<div align="center">


---

# ✨ Features

## 🤖 AI Crop Doctor

Upload a crop image and instantly receive

- Disease Detection
- Confidence Score
- AI Diagnosis
- Treatment Guide
- Fertilizer Recommendation
- Preventive Measures

---

## 🌦 Weather Intelligence

Real-time weather insights with AI recommendations.

Instead of simply showing weather data, FarmOS tells farmers **what action should be taken.**

Example

✔ Delay irrigation

✔ Avoid pesticide spraying

✔ Harvest mature crops

✔ High rainfall alert

---

## 💧 Smart Irrigation

AI calculates

- Water Requirement
- Soil Moisture
- Crop Water Stress
- Irrigation Schedule

Supports future ESP32 & IoT integration.

---

## 📈 Yield Predictor

Estimate future production using AI.

Input

- Soil
- Crop
- Rainfall
- Weather
- Fertilizer
- Historical Data

Output

- Expected Yield
- Revenue Forecast
- Confidence Score

---

## 📊 Market Intelligence

Live mandi prices with AI recommendations.

Features

- Price Forecasting
- Nearby Market Comparison
- Hold/Sell Suggestions
- Historical Trends

---

## 🏛 Government Scheme Matcher

Automatically finds

- PM-Kisan
- Crop Insurance
- Solar Subsidy
- Agriculture Loans

based on farmer eligibility.

---

## 🎤 AI Voice Assistant

Multilingual AI assistant supporting

- English
- Hindi
- Marathi
- Regional Languages

Supports

- Voice Commands
- AI Chat
- Farming Consultation

---

## 🌍 Digital Twin

Live visualization of the farm.

Displays

- Soil Moisture
- Active Fields
- Crop Health
- Irrigation Status
- Yield Prediction
- Weather Alerts

---

# 🏗 System Architecture

```text
                           FARMOS

                    Farmer Web / Mobile
                            │
                            ▼
                    Next.js Frontend
                            │
                            ▼
                 REST API / GraphQL Layer
                            │
     ┌──────────────────────┼─────────────────────┐
     │                      │                     │
 Authentication       Business Logic       AI Services
 JWT / OAuth          Farm Modules         FastAPI
     │                      │                     │
     └───────────────┬──────┴───────────────┬─────┘
                     │                      │
             PostgreSQL Database      Redis Cache
                     │
        ┌────────────┼─────────────┐
        │            │             │
   Weather API   Market API   Govt API
        │
        ▼
  Recommendation Engine
        │
        ▼
 Personalized Farming Advice

(Optional)

ESP32
│
├── Soil Moisture
├── Water Flow
├── Temperature
├── Humidity
└── GPS
```

---

# 🧠 AI Architecture

```text
            User Input

     Image • Voice • Text

             │

             ▼

      AI Processing Layer

 ┌───────────────────────────────┐
 │ Computer Vision               │
 │ Large Language Model          │
 │ OCR                           │
 │ Weather Intelligence          │
 │ Recommendation Engine         │
 │ Yield Prediction              │
 │ Disease Detection             │
 └───────────────────────────────┘

             │

             ▼

      Decision Intelligence

             │

             ▼

 AI Farming Recommendations
```

---

# ⚙ Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- TailwindCSS
- Shadcn UI
- Recharts

---

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Redis

---

## AI

- Python
- FastAPI
- TensorFlow
- PyTorch
- OpenCV
- Gemini API

---

## Cloud

- AWS EC2
- AWS S3
- AWS RDS
- Docker
- GitHub Actions

---

## IoT (Future)

- ESP32
- MQTT
- Soil Sensors
- Water Sensors
- Smart Pumps

---

# 📂 Project Structure

```bash
FarmOS
│
├── apps
│   ├── web
│   ├── backend
│   └── ai-service
│
├── packages
│   ├── ui
│   ├── database
│   ├── shared
│   └── config
│
├── docs
│
├── docker
│
└── README.md
```

---

# 🚀 Workflow

```text
Farmer Login

      │

      ▼

Dashboard

      │

      ▼

Choose Service

      │

      ▼

Backend API

      │

      ▼

Database
+
AI Models
+
Weather APIs
+
Market APIs

      │

      ▼

Recommendation Engine

      │

      ▼

Interactive Dashboard
```

---

# 🎯 MVP

- ✅ AI Crop Doctor
- ✅ Weather Intelligence
- ✅ Smart Irrigation
- ✅ Market Intelligence
- ✅ Government Scheme Matcher
- ✅ AI Voice Assistant
- ✅ Farm Dashboard
- ✅ Digital Twin Overview

---

# 🛣 Roadmap

### Phase 1

- Authentication
- Dashboard
- AI Crop Doctor
- Weather Intelligence
- Market Prices

### Phase 2

- Smart Irrigation
- AI Voice
- Yield Prediction
- Expense Tracker

### Phase 3

- IoT Integration
- Drone Monitoring
- Satellite Analytics
- Blockchain Supply Chain
- Carbon Footprint Monitoring

---

# 🌱 Why FarmOS?

✔ AI-Powered Farming

✔ Precision Agriculture

✔ Modern Dashboard Experience

✔ Digital Twin Technology

✔ Sustainable Agriculture

✔ Cloud Native Architecture

✔ Future IoT Ready

✔ Modular & Scalable

---

<div align="center">



</div>
