# /seed-demo command
# Usage: /seed-demo
# Seeds the Supabase database with demo data for the college presentation

Seed the Supabase database with demo data for the Engineered Futures presentation.

Create:
1. Two demo student accounts (credentials defined in CLAUDE.md under "Seed Data for Demo")
2. At least 20 real resources in the resources table (mix of NPTEL, YouTube, GitHub links)
   - 10 for AI & DS branch (Sem 5-6)
   - 5 for Computer Engineering
   - 5 general engineering resources
3. Quiz results for both demo students matching their profiles

Use Supabase admin client (service role key) for seeding.
Write a seed script at scripts/seed.ts that can be run with: npx ts-node scripts/seed.ts
After seeding, confirm how many rows were inserted into each table.
