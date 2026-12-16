# Muhammad Hamza – Portfolio

Personal portfolio website of Muhammad Hamza, a data scientist based in Oakville, Ontario.

**Live site:** https://mrhamxo.github.io

## Features

- Hero slider that introduces me and then each featured project
- About, skills, projects, education and certifications sections
- Project cards with screenshots, highlights and links to code and live demos
- Day and dark mode, remembered on each device
- Slide-out menu on phones
- Contact form powered by [Formspree](https://formspree.io)

## Featured projects

| Project | Tools | Links |
| --- | --- | --- |
| Canadian retail trade sales analytics | Python, Pandas, SQL, Power BI, Forecasting | [Code](https://github.com/mrhamxo/Canadian-Monthly-Retail-Trade-Sales-Analytics-Project) |
| AI Pakistan travel planner | LLMs, Python, Vercel | [Code](https://github.com/mrhamxo/AI-Pakistan-Travel-Planner-Safety-Guide) · [Demo](https://ai-pakistan-travel-planner-safety-g.vercel.app) |
| Intelligent log classification | NLP, BERT, Scikit-learn, LLMs | [Code](https://github.com/mrhamxo/Intelligent-Log-Messages-Classification-System) · [Demo](https://log-messages-classification.streamlit.app/) |
| Canadian house price prediction | Scikit-learn, Regression, Streamlit | [Code](https://github.com/mrhamxo/Canadian-housing-price-predictions) |
| Modular RAG PDF chatbot | RAG, FastAPI, ChromaDB, LLaMA 3, Streamlit | [Code](https://github.com/mrhamxo/Modular-RAG-Powered-PDF-Chatbot) |
| YouTube sentiment insights with MLOps | DVC, MLflow, NLP | [Code](https://github.com/mrhamxo/youtube-sentiment-insights-using-MLOPs) |

## Built with

HTML, CSS and plain JavaScript, hosted on GitHub Pages. There is no build step and nothing to install.

## Project structure

```
├── index.html      Page layout and text
├── css/style.css   Styling
├── js/data.js      Skills, projects, certificates and contact settings
├── js/main.js      Builds the page, runs the slider and contact form
└── assets/         Favicon and project screenshots
```

## Run locally

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/mrhamxo/mrhamxo.github.io.git
```

## Updating content

- **Skills, projects and certificates:** edit `js/data.js`.
- **About and education:** edit `index.html`.
- **Project screenshots:** add images to `assets/projects/` and set the `img` path in `js/data.js`.

Changes pushed to `main` are published automatically once GitHub Pages is enabled.

## Contact

- [LinkedIn](https://www.linkedin.com/in/muhammad-hamza-khattak/)
- [GitHub](https://github.com/mrhamxo)

## License

Released under the [MIT License](LICENSE).
