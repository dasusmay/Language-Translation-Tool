# CodeAlpha_LanguageTranslationTool

A web-based Language Translation Tool built with **Flask**, **deep-translator**, and **gTTS** — created for the CodeAlpha Artificial Intelligence Internship (Task 1).

## ✨ Features
- Clean, responsive web UI to enter text and select source & target languages
- Auto language detection
- Translation powered by Google Translate (via `deep-translator`, no API key required)
- Swap source/target languages with one click
- Copy translated text to clipboard
- Text-to-speech playback of the translated text (via `gTTS`)
- Live character counter and clear button

## 🛠️ Tech Stack
- **Backend:** Python, Flask
- **Translation:** deep-translator (GoogleTranslator)
- **Text-to-Speech:** gTTS
- **Frontend:** HTML, CSS, JavaScript (vanilla, fetch API)

## 📂 Project Structure
```
CodeAlpha_LanguageTranslationTool/
│── app.py                 # Flask backend (routes: /, /translate, /speak)
│── requirements.txt
│── templates/
│     └── index.html       # Main UI
│── static/
│     ├── style.css
│     └── script.js
└── README.md
```

## 🚀 How to Run
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/CodeAlpha_LanguageTranslationTool.git
   cd CodeAlpha_LanguageTranslationTool
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the app:
   ```bash
   python app.py
   ```
4. Open your browser at:
   ```
   http://127.0.0.1:5000
   ```

## 📌 How It Works
1. Enter text in the input box.
2. Select the source language (or leave on "Detect Language") and the target language.
3. Click **Translate** — the text is sent to the Flask backend, which calls Google Translate via `deep-translator`.
4. The translated text appears in the output box, where you can copy it or listen to it using the speaker button.

## 🎓 Internship
This project was built as part of the **CodeAlpha Artificial Intelligence Internship**.

- Website: www.codealpha.tech
