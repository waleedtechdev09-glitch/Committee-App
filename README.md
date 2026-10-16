# Committee App – legal pages (Next.js + Tailwind)

    npm install
    npm run dev      # http://localhost:3000  (/ redirects to /privacy)
    npm run build && npm start

- Edit the app name, email and date in `lib/site.ts`.
- Edit the text in `app/privacy/page.tsx` and `app/terms/page.tsx`.
- Colours live as CSS variables in `app/globals.css` (copied from AppColors, with dark mode).
- URLs to give the stores: `/privacy` and `/terms`.
