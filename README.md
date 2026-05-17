# Energy Coach — Daily Performance System

Daily check-in app with AI diagnosis. Saves every entry as a row in Google Sheets.

## Deploy to Vercel

### Environment Variables (add these in Vercel before deploying)

| Variable | Value |
|---|---|
| `VITE_SHEET_ID` | `1ypfvv3pjID-a-6zhOx3glsXI1G6MNUgvO_XTDp_wPsc` |
| `VITE_GOOGLE_CLIENT_EMAIL` | `energy-coach@voltaic-spider-496614-c7.iam.gserviceaccount.com` |
| `VITE_GOOGLE_PRIVATE_KEY` | Your full private key including BEGIN/END lines |
| `VITE_ANTHROPIC_KEY` | Your Anthropic API key |

### Steps
1. Push this folder to a GitHub repo
2. Go to vercel.com → Import that repo
3. Add the 4 environment variables above
4. Deploy
5. On mobile: open the URL → Share → Add to Home Screen

## Local development

```bash
npm install
# Create .env.local with the 4 variables above
npm run dev
```
