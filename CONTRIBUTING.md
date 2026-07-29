# Contributing

This is a portfolio project, so changes should stay focused and easy to review.

## Local Setup

```bash
npm install
npm run dev
```

For the Python service:

```bash
cd ml_service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

## Guidelines

- Do not commit `.env`, `.env.local`, Python virtual environments, or build outputs.
- Keep API keys in local environment files only.
- Run `npm run build` before committing frontend changes.
- Keep mock/demo data clearly separated from production-ready code.
- Prefer small fixes over broad rewrites.
