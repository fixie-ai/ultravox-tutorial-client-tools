# Ultravox API Tutorial:  Building Interactive UI with Client Tools
This repo serves as the starting point for the [tutorial](https://docs.ultravox.ai/guides/clienttoolstutorial) from the Ultravox documentation.

## Set-up
1. Create a file called `.env.local` with these two lines, and fill them in:
```bash
ULTRAVOX_API_KEY=
DEMO_PASSWORD=
```
  * `ULTRAVOX_API_KEY` is your Ultravox API key.
  * `DEMO_PASSWORD` is what a visitor must enter to start a call. Your account pays for the calls, so the app refuses all calls until this has at least 16 characters. `openssl rand -hex 16` makes a good one.

## Running
1. This repo uses `pnpm`. Installation instructions [here](https://pnpm.io/installation).
1. Install all depedencies with `pnpm install`.
1. Run the app with `pnpm dev`.


## Before you deploy
A shared password is enough for a tutorial. For a public site, add your own sign-in, per-user limits or a CAPTCHA in `app/api/ultravox/check-caller.ts`, which lists the options. Calls end after 10 minutes, unless you set `maxDuration` in `app/demo-config.ts`.

## Query Params
| What | Parameter | Notes |
|--------|--------|---------|
|**Debug Logging**|`showDebugMessages=true`| Turns on some additional console logging.|
|**Speaker Mute Toggle**|`showSpeakerMute=true`| Shows the speaker mute button.|
|**Change Model**|`model=ultravox-v0.6`|Changes the model. It must be one of `allowedModels` in `app/api/ultravox/route.ts`.|
|**Enable User Transcripts**|`showUserTranscripts=true`|Displays user transcripts. Otherwise, only Ultravox/agent transcripts are shown.|
