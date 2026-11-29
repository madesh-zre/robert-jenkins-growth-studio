# Local registration API
Run `python server.py` from this folder (Python 3.9+). No dependencies required. The server binds to `127.0.0.1:8765` and accepts development requests from `http://localhost:5173`.

`GET /api/health` returns an operational status. `POST /api/register` accepts JSON `{ "name": "...", "email": "...", "organisation": "...", "consent": true }`. A valid request returns HTTP 201; invalid fields return 422. The local service writes records to `registrations.jsonl`; keep that file private and out of source control. Test with local data only.

For public Vercel/Netlify preview, browser-side submission to localhost will not work for remote viewers. Provide a reviewable deployment/build and include actual local API test evidence; do not imply a public production registration backend exists.
