# Dream Interpreter (Flask + OpenAI)

This project is a Flask web app that interprets dreams in two modes:

- `Analyze` mode: generates a symbolic, Jungian-style text interpretation.
- `Imagine` mode: generates surreal dream imagery from the prompt.

## Entry Point

The application entry point is `app.py`.

- Local dev entry: `python3 app.py`
- WSGI entry (for Gunicorn/Render): `app:app`

## Requirements

- Python 3.10+
- An OpenAI API key

## Setup

```bash
# 1) Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate

# 2) Install dependencies
pip install flask openai python-dotenv gunicorn

# 3) Configure environment
# Create/edit .env and add:
# OPENAI_API_KEY=your_key_here
```

## Run the App

### Option A: Local development

```bash
source venv/bin/activate
python3 app.py
```

Open `http://127.0.0.1:5000`.

### Option B: Production-style server

```bash
source venv/bin/activate
gunicorn app:app
```

## How to Use

1. Enter a dream description.
2. Select a mode:
   - `Analyze the dream (text)`
   - `Imagine the dream (image)`
3. Click `Dream`.
4. Read the interpretation or view/download the generated image.

Hosted version: `https://cart498-a4-18az.onrender.com/`

## Tests

There are currently no automated tests in this repository (`tests/` and test configs are not present).

### Current way to validate behavior (manual smoke test)

1. Start the app (`python3 app.py`).
2. Submit a dream in `Analyze` mode and confirm text output appears.
3. Submit a dream in `Imagine` mode and confirm an image appears.
4. Confirm errors are shown in-page if API key is missing/invalid.

### If you add pytest tests later

```bash
source venv/bin/activate
pytest -q
```
