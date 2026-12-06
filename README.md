<div align="center">

# Kids Story Maker

**Type a story idea and get a colourful, kid-safe picture story with narration and a video to download.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://visiontale-creator.vercel.app)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TanStack Start](https://img.shields.io/badge/TanStack-Start-FF4154)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-Stories-F55036)

### [Try the live demo](https://visiontale-creator.vercel.app)

</div>

> Repository name: `visiontale-creator`. The app has been turned into a kids edition, so there are no genre or character options: you only type an idea.

## Overview

Kids Story Maker turns a child's idea into a short, happy story for ages 4 to 9. The AI splits the story into five scenes, draws a bright cartoon picture for each one, and reads it aloud. You can then play the story, add more scenes, and export it as a video.

## Screenshots

### Home
![Home page with the story idea box](docs/screenshots/home.png)

### Generated story
![A generated story with title, short summary and text](docs/screenshots/story.png)

> The story text above is a sample written for the screenshot. Pictures are created live by the app.

## Features

- One box and one button: type an idea and tap **Make my story!**
- Gentle stories in simple words, with a kind lesson and nothing scary
- Five scenes, each with a colourful storybook-style picture
- Spoken narration, using the browser voice or ElevenLabs
- **Play my story** mode that shows pictures and plays narration scene by scene
- Add as many scenes as you like with **+ Add next scene**
- Move, edit or delete scenes, and make a new picture for any scene
- Optional free AI video clip for a scene (limited daily quota); scenes without a clip play as animated pictures
- Export the whole story as a video file

## How it works

1. The idea is sent to a Groq language model, which writes the story and five scene descriptions.
2. Each scene description is turned into a picture by Pollinations.
3. Narration is created in the browser, or with ElevenLabs if a key is set.
4. Optional clips come from a free Wan 2.2 space on Hugging Face.
5. Export records the scenes, pictures and narration into one video in the browser.

## Tech stack

React 19, TypeScript, TanStack Start and Router, Tailwind CSS 4, Nitro, Groq, Pollinations, ElevenLabs, Hugging Face (`@gradio/client`), Vercel.

## Run locally

```bash
git clone https://github.com/sisirats005-ux/visiontale-creator.git
cd visiontale-creator
npm install
cp .env.example .env.local   # then add your GROQ_API_KEY
npm run dev
```

Open http://localhost:5173

## Environment variables

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY` | Required. Writes the stories (free key from console.groq.com/keys) |
| `GROQ_MODEL` | Optional. Overrides the default model, `openai/gpt-oss-120b` |
| `ELEVENLABS_API_KEY` | Optional. Better narration voice; the browser voice is used without it |
| `ELEVENLABS_VOICE_NAME`, `ELEVENLABS_VOICE_ID` | Optional. Pick the narration voice |

Pictures need no key. Never commit real keys to GitHub.

## Deploy on Vercel

1. Import this repository in Vercel.
2. Add `GROQ_API_KEY` under **Settings > Environment Variables** for Production and Preview.
3. Redeploy after adding or changing a variable.

## Project structure

```text
├── src/
│   ├── routes/              # Home page
│   ├── components/          # Scene cards, controls, player, export
│   ├── lib/services/        # Story, images, narration, clips, video export
│   └── styles.css           # Colourful kids theme
├── docs/screenshots/
├── vite.config.ts           # TanStack Start and Nitro (Vercel server)
└── .env.example
```

## Limitations

- Free AI services have daily limits, so a story or a clip can occasionally fail. Try again later.
- Free video clips can take a minute or more and may be unavailable at busy times.
- Generated pictures can look different from scene to scene, and AI stories should be read by a grown-up first.
- Exported videos are made in the browser, so very long stories can be slow on phones.

## Author

**Sisira TS**, AI & ML Engineering student, Kerala, India
[GitHub](https://github.com/sisirats005-ux) · [LinkedIn](https://www.linkedin.com/in/sisirats/)
