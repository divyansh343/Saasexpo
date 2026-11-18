const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const siteConfig = require('./site-config');

// Load environment variables for next-sitemap execution
const envPath = path.join(__dirname, '.env.local');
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

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: siteConfig.url,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 10000,
  exclude: [
    '/admin',
    '/admin/*',
    '/test',
    '/test/*',
    '/api',
    '/api/*',
    '/auth',
    '/auth/*',
    '/ai',
    '/ai/*',
    '/rest-ai',
    '/rest-ai/*',
    '/opengraph-image',
    '*/opengraph-image'
  ],
  transform: async (config, url) => {
    // Custom transformations for static and dynamic pages
    if (url === siteConfig.url || url === `${siteConfig.url}/`) {
      return {
        loc: siteConfig.url,
        changefreq: 'daily',
        priority: 1.0,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.includes('/categories') && !url.includes('/categories/')) {
      return {
        loc: url,
        changefreq: 'daily',
        priority: 0.9,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.includes('/tasks') && !url.includes('/tasks/')) {
      return {
        loc: url,
        changefreq: 'daily',
        priority: 0.9,
        lastmod: new Date().toISOString(),
      };
    }
    return {
      loc: url,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
  additionalPaths: async (config) => {
    const result = [];

    // Ensure homepage is explicitly in the sitemap
    result.push({
      loc: '/',
      changefreq: 'daily',
      priority: 1.0,
      lastmod: new Date().toISOString(),
    });

    if (!supabaseUrl || !supabaseKey) {
      console.warn('Supabase credentials not found for sitemap dynamic generation');
      return result;
    }

    try {
      const supabase = createClient(supabaseUrl, supabaseKey);

      // 1. Fetch Tools
      const { data: tools } = await supabase
        .from('tools')
        .select('slug, updated_at, created_at');

      if (tools && tools.length > 0) {
        for (const tool of tools) {
          if (!tool.slug) continue;
          result.push({
            loc: `/tools/${tool.slug}`,
            changefreq: 'daily',
            priority: 0.95,
            lastmod: tool.updated_at || tool.created_at || new Date().toISOString(),
          });
        }
      }

      // 2. Fetch Categories
      const { data: categories } = await supabase
        .from('categories')
        .select('slug');

      if (categories && categories.length > 0) {
        for (const cat of categories) {
          if (!cat.slug) continue;
          result.push({
            loc: `/categories/${cat.slug}`,
            changefreq: 'weekly',
            priority: 0.85,
            lastmod: new Date().toISOString(),
          });
        }
      }

      // 3. Fetch Tasks
      const { data: tasks } = await supabase
        .from('tasks')
        .select('slug');

      if (tasks && tasks.length > 0) {
        for (const task of tasks) {
          if (!task.slug) continue;
          result.push({
            loc: `/tasks/${task.slug}`,
            changefreq: 'weekly',
            priority: 0.8,
            lastmod: new Date().toISOString(),
          });
        }
      }
    } catch (err) {
      console.error('Error in next-sitemap additionalPaths:', err);
    }

    return result;
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Applebot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'anthropic-ai',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'cohere-ai',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Meta-ExternalAgent',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
      {
        userAgent: 'Bytespider',
        allow: '/',
        disallow: ['/admin/', '/test/', '/api/', '/auth/', '/ai/', '/rest-ai/'],
      },
    ],
    additionalSitemaps: [
      `${siteConfig.url}/sitemap.xml`,
    ],
  },
};
