export function getToolFaqs(tool, category, relatedTools = [], toolHostname = '') {
  if (!tool) return []

  const categoryName = category?.name || 'Software'
  const host = toolHostname || (tool.url ? tool.url.replace(/^https?:\/\//, '').split('/')[0] : 'official portal')
  const pros = Array.isArray(tool.pros) && tool.pros.length > 0 ? tool.pros.slice(0, 3).join(', ') : null
  const features = Array.isArray(tool.features) && tool.features.length > 0 ? tool.features.slice(0, 4).join(', ') : null
  const alternatives = Array.isArray(relatedTools) && relatedTools.length > 0 
    ? relatedTools.map(t => t.title).filter(Boolean).join(', ') 
    : null

  return [
    {
      question: `What is ${tool.title} and what does it do?`,
      answer: `${tool.title} is an audited ${categoryName} software solution designed to ${tool.short_description || tool.headline || 'streamline modern tech and productivity workflows'}. Verified by SaaSExpo with an aggregate score of ${tool.stars || 5.0}/5.0.`
    },
    {
      question: `What is the pricing model for ${tool.title}?`,
      answer: `${tool.title} is categorized under a ${tool.pricing_type || 'freemium'} pricing tier. You can explore standard access or upgrade options directly on ${host}.`
    },
    {
      question: `What are the core capabilities and key benefits of ${tool.title}?`,
      answer: features 
        ? `${tool.title} offers top capabilities including ${features}.${pros ? ` Verified advantages include ${pros}.` : ''}`
        : `${tool.title} provides high-performance tooling for ${categoryName.toLowerCase()}, built with modern cloud infrastructure, intuitive UI, and reliable workflow integrations.`
    },
    {
      question: `How does SaaSExpo review and verify tools like ${tool.title}?`,
      answer: `Every tool listed on SaaSExpo undergoes verification assessing domain security, uptime health, user sentiment, and pricing integrity under our Kohinoor standard.`
    },
    {
      question: `What are the top alternatives to ${tool.title}?`,
      answer: alternatives 
        ? `Leading alternatives in the ${categoryName} space include ${alternatives}. Compare these solutions with full benchmark data on SaaSExpo.`
        : `Explore curated alternatives in the ${categoryName} category on SaaSExpo to compare pricing, features, and verified user ratings.`
    }
  ]
}
