# CSC309 E11 Deployment

This project is set up so the auto-tester can fetch:

- `GET /csc309-e11`
- Response content type: `text/html`
- HTML includes:

```html
<div id="auto-tester">
  Hi. I am __utorid__, and I have learned how to develop a full-stack web app
  and deploy it!
</div>
```

## 1) Fill in your UTorID

Update both files:

- `app/csc309-e11/route.js` (`UTORID` constant)
- `script.js` (`getUTorId` return value)

## 2) Deploy on Vercel (free)

1. Push this folder to GitHub.
2. Go to Vercel and import the repository.
3. Framework preset: Next.js.
4. Deploy.
5. Confirm this URL works in browser:
   - `https://YOUR_DOMAIN/csc309-e11`

Vercel serves over standard web ports (80/443 externally), so this meets the port requirement.

## 3) Fill submission script

In `script.js`, set:

- `getBaseUrl()` to protocol + domain only (example: `https://my-app.vercel.app`)
- `getUTorId()` to your UTorID

## 4) Final check before submission

- `curl https://YOUR_DOMAIN/csc309-e11`
- Ensure output contains the exact div with id `auto-tester` and your UTorID.
- Submit only `script.js` to Markus.

Keep your deployment live for at least one week after the deadline.
