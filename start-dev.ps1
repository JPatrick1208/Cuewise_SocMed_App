$env:DATABASE_URL="postgresql://username:password@localhost:5432/cuewise"
$env:REPLIT_DOMAINS="localhost:3000"
$env:REPL_ID="local-development" 
$env:NODE_ENV="development"
npx tsx server/index.ts
