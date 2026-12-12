# Portfolio — regole

Sito Vite + React del portfolio, online su https://lucasquarcella.xyz.

## Pubblicazione (dal 12 dicembre 2026)
- **Vercel personale**, team `luca2001` (piano Hobby), progetto `portfolio`. Mai il team `fdgold` (lavoro).
- Push su `main` = produzione (repo collegato su Vercel). Indirizzo Vercel: https://portfolio-sand-two-30.vercel.app.
- CLI: `npx vercel --global-config C:/Users/lucas/.vercel-personale --scope luca2001 …` (credenziali separate da quelle di FDGOLD, che restano predefinite sul PC). In Git Bash, per `vercel api`, prima `export MSYS_NO_PATHCONV=1`.
- `vercel.json`: `/theoria` e `/theoria/*` vanno a theoria (progetto Vercel `theoria`, https://theoria-alpha.vercel.app); il resto a `index.html`.
- `public/_redirects` è la vecchia configurazione Netlify: non usata, da togliere quando i siti Netlify saranno eliminati.

## Dominio
- `lucasquarcella.xyz` è registrato su **Netlify** (solo registrar e DNS; scadenza 3 gennaio di ogni anno, rinnovo automatico da attivare sul pannello Netlify).
- DNS su Netlify: A `216.198.79.1` e `64.29.17.1` per il dominio, CNAME `www` → `66f1f182ff93c0dd.vercel-dns-017.com`. `mithril.lucasquarcella.xyz` è riservato a Mithril.
