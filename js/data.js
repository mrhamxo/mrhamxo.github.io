// Site content. Edit this file to change skills, projects and certificates.
// main.js reads these values and builds the page.

// Contact form: create a free form at https://formspree.io, then paste its
// endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'. While it is empty,
// the form opens the visitor's email app with the message filled in instead.
const contact={email:'mr.hamxa942@gmail.com',formEndpoint:'https://formspree.io/f/myejjebk'};

const skills=[
['Programming and data',['Python','Pandas','NumPy','SQL','MySQL','PostgreSQL','Jupyter']],
['Analysis and statistics',['Exploratory data analysis','Statistical modeling','Time-series forecasting','Data cleaning and validation','Feature engineering']],
['Machine learning',['Scikit-learn','TensorFlow','Predictive modeling','Hyperparameter tuning','Model evaluation','NLP']],
['AI engineering',['RAG','LangChain','LangGraph','Hugging Face Transformers','Prompt engineering','LLM evaluation']],
['Data platforms and BI',['Databricks','Spark SQL','Snowflake','Power BI','Dash','Streamlit']],
['Tools and delivery',['MLflow','DVC','Docker','FastAPI','Git and GitHub']]
];
const gh='https://github.com/mrhamxo/';
const projects=[
{t:'Canadian retail trade sales analytics',d:'End-to-end analysis of 76K+ Statistics Canada retail records from 2017 to 2026: cleaning, SQL validation, Power BI and Dash dashboards, and time-series forecasting of sales by industry and region.',s:['Python','Pandas','SQL','Power BI','Forecasting'],k:'76K+ records, 2017 to 2026',img:'assets/projects/retail-collage.png',bg:'#dfe5f3',alt:'Retail sales charts: forecast, seasonality and growth',h:["Cleaned 76,482 Statistics Canada records, January 2017 to February 2026","Built a 4-page Power BI dashboard and Python charts on industries, provinces, seasonality and e-commerce","Forecast the next 12 months of sales with a confidence band"],r:'Canadian-Monthly-Retail-Trade-Sales-Analytics-Project'},
{t:'AI Pakistan travel planner',d:'An AI travel guide that plans complete trips to Pakistani destinations, with itineraries and safety guidance, deployed live on Vercel.',s:['LLMs','Python','Vercel'],k:'Live on Vercel',img:'assets/projects/travel-collage.png',bg:'#dfe5f3',alt:'Travel planner pages: home, trip planner, chat and safety map',h:["Creates day-by-day itineraries with a cost breakdown","Shows weather and road alerts on a safety map","Includes AI chat, bus schedules, packing lists and an emergency guide"],r:'AI-Pakistan-Travel-Planner-Safety-Guide',live:'https://ai-pakistan-travel-planner-safety-g.vercel.app'},
{t:'Canadian house price prediction',d:'A web app that predicts house prices across 45 Canadian cities from real listing data, with a Scikit-learn model behind a Streamlit interface.',s:['Scikit-learn','Regression','Streamlit'],k:'Prices across 45 cities',img:'assets/projects/house-collage.png',bg:'#dfe5f3',alt:'House price model charts and data exploration',h:["Used about 27,000 home listings from 45 Canadian cities","Cleaned the data, engineered features and compared regression models","Built a Streamlit app with price prediction and city insight pages"],r:'Canadian-housing-price-predictions'},
{t:'Modular RAG PDF chatbot',d:'Upload one or more PDFs and ask questions in plain English. A modular retrieval-augmented pipeline with a FastAPI backend, Streamlit front end, ChromaDB vectors and LLaMA 3 served through Groq.',s:['RAG','FastAPI','ChromaDB','LLaMA 3','Streamlit'],k:'Answers from your PDFs',img:'assets/projects/rag-collage.png',bg:'#dfe5f3',alt:'PDF chatbot screen, how it works and tools used',h:["Upload several PDFs and ask questions across them","FastAPI backend with ChromaDB and Hugging Face embeddings","Answers from LLaMA 3 on Groq, with downloadable chat history"],r:'Modular-RAG-Powered-PDF-Chatbot'},
{t:'YouTube sentiment insights with MLOps',d:'Sentiment analysis of YouTube comments built as a reproducible pipeline: DVC for orchestration, MLflow for experiment tracking, and automated model deployment.',s:['MLOps','DVC','MLflow','NLP'],k:'Reproducible MLOps pipeline',img:'assets/projects/sentiment-collage.png',bg:'#dfe5f3',alt:'Sentiment model results and data exploration charts',h:["LightGBM with TF-IDF classifies comments as positive, neutral or negative","DVC pipeline with MLflow experiment tracking and a model registry","Flask API, Streamlit dashboard and Docker support"],r:'youtube-sentiment-insights-using-MLOPs'},
{t:'Intelligent log classification',d:'A hybrid system that categorizes system log messages with regex rules, BERT embeddings and an LLM fallback, automating log triage for monitoring teams.',s:['NLP','BERT','Scikit-learn','LLMs'],k:'Automated log triage',img:'assets/projects/logs-collage.png',bg:'#dfe5f3',alt:'Log classification app, model results and pipeline',h:["Regex rules handle known log formats first","BERT embeddings with a scikit-learn model classify the rest","An LLM handles complex cases, for CSV files or single messages"],live:'https://log-messages-classification.streamlit.app/',r:'Intelligent-Log-Messages-Classification-System'}
];

const more=[['Insurance premium prediction','ML-Insurance-Premium-Predictor-FastAPI-Docker'],['MRI brain tumor classifier','MRI-Brain-Tumor-Multi-Classification'],['NER with BERT','Name-Entity-Recognition-NER-Using-BERT'],['LangGraph agentic chatbot','LangGraph-Powered-Agentic-Chatbot'],['JobFit resume matcher','JobFit-AI-Resume-Matching-Interview-Question-Generator'],['All repositories','?tab=repositories']];

const certs=[['Google Data Analytics','2023'],['Google Project Management','2023'],['Generative AI Engineering with LLMs','2025'],['IBM Data Analyst Professional Certificate','2026'],['Microsoft Azure AI-900','2026']];
