import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Episode {
  code: string;
  title: string;
  subtitle: string;
  match: string;
  tag: string;
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  thumbnail: string;
}

const PORTRAIT_URL = "/deepak-portrait.jpg";
const RESUME_PDF_URL = "#"; // Replace with your direct resume PDF link if hosted

const EPISODES: Episode[] = [
  {
    code: "S01 · E01",
    title: "AQLYNTOR v12.0",
    subtitle: "AI Security Gateway & PII Governance",
    match: "98% Match",
    tag: "Featured",
    stack: ["FastAPI", "RAG", "Docker", "Prometheus", "GitHub Actions"],
    summary:
      "Open-source AI security gateway and PII governance framework featuring RAG PII masking, automated red-teaming sandboxes, and Prometheus telemetry.",
    highlights: [
      "Real-time PII detection and masking across RAG & LLM workflows",
      "Automated red-teaming sandboxes for prompt & policy testing",
      "Prometheus telemetry & CI/CD automation via GitHub Actions",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
  },
  {
    code: "S01 · E02",
    title: "AEGIS 3.0",
    subtitle: "AI Research & Evaluation Workbench",
    match: "97% Match",
    tag: "Watch Now",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Ollama", "Next.js", "TypeScript"],
    summary:
      "Open-source AI research and evaluation workbench with SHIELD LAB, Companion Lab, Memory & Control, and Governance Hub modules.",
    highlights: [
      "Modular evaluation workflows across SHIELD LAB & Companion Lab",
      "Persistent memory & control inspection with SQLAlchemy/SQLite",
      "Local & API model execution paired with Next.js + TypeScript UI",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    code: "S01 · E03",
    title: "Zepto Support Assistant",
    subtitle: "Policy-Grounded RAG Assistant",
    match: "96% Match",
    tag: "Top Pick",
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB"],
    summary:
      "Policy-oriented retrieval-augmented generation assistant engineered for context-grounded support workflows.",
    highlights: [
      "Policy-aware retrieval backed by ChromaDB vector search",
      "Multi-step agent orchestration using LangGraph",
      "FastAPI service layer for low-latency support queries",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER/zepto-capstone",
    thumbnail:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
  },
  {
    code: "S01 · E04",
    title: "EcoTwin AI",
    subtitle: "Multi-Agent Smart City Digital Twin",
    match: "95% Match",
    tag: "Series",
    stack: ["Python", "Multi-Agent AI", "Data Pipelines"],
    summary:
      "Multi-agent digital twin framework for smart-city risk prediction and sustainable decision support.",
    highlights: [
      "Coordinated agents simulating urban risk & sustainability scenarios",
      "Structured data pipelines for scenario evaluation",
      "Decision-support framing for city & infrastructure planning",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80",
  },
  {
    code: "S01 · E05",
    title: "Sentiment Analysis MLOps App",
    subtitle: "Peer-Reviewed Production Pipeline",
    match: "96% Match",
    tag: "IJERST 2026",
    stack: ["Python", "FastAPI", "TextBlob", "Docker", "CI/CD"],
    summary:
      "Sentiment analysis web app and REST API with automated CI/CD workflows, published in IJERST (Vol. 22, Issue 4(1), Oct 2026).",
    highlights: [
      "Peer-reviewed in IJERST (Oct 2026) with reproducible MLOps setup",
      "Containerized FastAPI inference service & feedback interface",
      "Automated build & deployment pipeline with Docker and CI/CD",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER/sentiment-mlops",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
];

const EXPERIENCE = [
  {
    season: "SEASON 03",
    role: "Data Science & AI Intern",
    org: "ConglomerateIT Services Pvt. Ltd. (Hyderabad)",
    period: "Apr 2026 – Sep 2026 (6 Months — Completed)",
    details:
      "Built data-processing workflows, multi-stage pipelines, and model-output validation.",
  },
  {
    season: "SEASON 02",
    role: "Cloud Engineer Intern",
    org: "Rejolt EdTech (Hyderabad)",
    period: "Sep 202
