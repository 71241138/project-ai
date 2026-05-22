# TaniCuaca — Groq Edition

Asisten cuaca berbasis **BMKG API + Groq AI** untuk membantu petani Indonesia.

## Cara Pakai
1. Buka `index.html` di browser
2. Pilih provinsi dan kecamatan
3. Klik **Ambil Cuaca**
4. Tanya apa saja tentang pertanian!

## Konfigurasi
Edit `config.js`:
- `GROK_API_KEY` — API key dari https://console.groq.com/keys
- `MODEL` — Model yang digunakan (default: `gemma2-9b-it`)
- `MAX_TOKENS` — Panjang jawaban AI (default: 1000)

## API yang Digunakan
- **BMKG** — Data cuaca real-time Indonesia
- **Groq** — AI inference (endpoint: `https://api.groq.com/openai/v1/chat/completions`)
