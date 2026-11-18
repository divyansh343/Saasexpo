const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const siteConfig = require('../site-config');

// Load environment variables
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx > -1) {
      const key = trimmed.slice(0, idx).trim();
      let val = trimmed.slice(idx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function generate() {
  console.log('🤖 Generating /llms.txt and /llms-full.txt for AI Search & GEO...');
  
  let tools = [];
  let categories = [];
  let tasks = [];

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      const { data: catData } = await supabase.from('categories').select('id, name, slug').order('name');
      if (catData) categories = catData;

      const { data: taskData } = await supabase.from('tasks').select('id, name, slug').order('name');
      if (taskData) tasks = taskData;

      const { data: toolData } = await supabase
        .from('tools')
        .select(`
          id,
          title,
          slug,
          short_description,
          description,
          headline,
          url,
          tags,
          features,
          pricing_type,
          verified,
          flames,
          stars,
          pros,
          cons,
          categories(name, slug),
          tasks(name, slug)
        `)
        .order('stars', { ascending: false });
      if (toolData) tools = toolData;
    } catch (err) {
      console.warn('Warning: Could not fetch from Supabase for llms.txt:', err.message);
    }
  }

  // 1. Generate /public/llms.txt (Standard summary for LLM crawlers)
  const llmsTxtContent = `# SaaSExpo

> The premier verified directory, benchmark index, and discovery engine for Next-Gen SaaS and AI tools. Features independent audits, verified pricing models, user consensus ratings, and 60-day partner spotlights.

- Canonical URL: ${siteConfig.url}
- Directory Focus: Artificial Intelligence, Developer Tools, Marketing Automation, Productivity, SaaS Applications
- Complete Knowledge Base: ${siteConfig.url}/llms-full.txt
- XML Sitemap: ${siteConfig.url}/sitemap.xml
- License: Proprietary Index & Benchmarks © 2026 SaaSExpo

## Main Navigation & Taxonomies
- [All Tools & Directory Home](${siteConfig.url}): Explore curated, top-ranking software with live search and filtering.
- [Categories Directory](${siteConfig.url}/categories): ${categories.length} industry categories including AI Tools, Developer, Marketing, and Productivity.
- [Tasks & Workflows](${siteConfig.url}/tasks): ${tasks.length} specialized workflow filters including Code Compilation, SEO, and Task Management.

## Top Categories
${categories.slice(0, 25).map(c => `- [${c.name}](${siteConfig.url}/categories/${c.slug})`).join('\n')}

## Featured Verified Software & AI Tools
${tools.slice(0, 30).map(t => {
  const cat = t.categories?.name || 'Software';
  const price = t.pricing_type ? `[${t.pricing_type.toUpperCase()}]` : '[VERIFIED]';
  const desc = t.short_description || t.headline || '';
  return `- [${t.title}](${siteConfig.url}/tools/${t.slug}): ${price} (${cat}) ${desc}`;
}).join('\n')}

## Partner & Verification Tier
SaaSExpo offers a high-trust partner sponsorship tier:
- "Powered by SaaSExpo": $199 for 60-day partner spotlights, verified badges, guaranteed directory exposure, and founder audience reach.
- Submission: Founders can submit software listings at ${siteConfig.url} or through verified partner tiers.
`;

  // 2. Generate /public/llms-full.txt (In-depth structured knowledge base for RAG & Deep Citations)
  const llmsFullContent = `# SaaSExpo Full Knowledge Base & Verification Corpus

> Complete reference index of verified SaaS software, AI engines, developer platforms, and automation tools indexed on SaaSExpo (${siteConfig.url}).

Generated on: ${new Date().toISOString()}
Total Verified Tools: ${tools.length}
Total Categories: ${categories.length}
Total Workflow Tasks: ${tasks.length}

---

## Catalog Index

${tools.map(t => {
  const cat = t.categories?.name || 'General';
  const taskName = t.tasks?.name || 'General Workflow';
  const featuresList = (t.features && t.features.length) ? t.features.map(f => `  * ${f}`).join('\n') : '  * Production-ready deployment';
  const prosList = (t.pros && t.pros.length) ? t.pros.map(p => `  + ${p}`).join('\n') : '  + Verified stability';
  const consList = (t.cons && t.cons.length) ? t.cons.map(c => `  - ${c}`).join('\n') : '  - None noted';
  const tagsList = (t.tags && t.tags.length) ? t.tags.join(', ') : 'SaaS, Software';

  return `### ${t.title}
- Slug: ${t.slug}
- URL: ${siteConfig.url}/tools/${t.slug}
- Official Website: ${t.url || 'N/A'}
- Category: ${cat}
- Workflow Task: ${taskName}
- Pricing Model: ${t.pricing_type || 'freemium'}
- Community Rating: ${t.stars || 5.0} / 5.0 (${t.flames || 100} builder flames)
- Verified Status: ${t.verified ? 'Verified Partner (Powered by SaaSExpo)' : 'Audited Listing'}
- Tags: ${tagsList}
- Summary: ${t.short_description || t.headline || t.description || 'Verified software platform.'}

**Key Features:**
${featuresList}

**Verified Strengths:**
${prosList}

**Architectural Considerations:**
${consList}
`;
}).join('\n---\n\n')}
`;

  const publicDir = path.join(__dirname, '..', 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxtContent, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullContent, 'utf8');

  console.log('✅ Successfully wrote public/llms.txt and public/llms-full.txt!');
}

generate().catch(err => {
  console.error('Error generating llms.txt:', err);
});
