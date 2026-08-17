const uid = (prefix, value, index) => `${prefix}-${String(value || index + 1).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
export const LEETCODE_PROFILE_URL = 'https://leetcode.com/u/zJ6Eg6KP4R/';
const legacyResearchBodies = {
  Overview: 'The paper presents a web-based Personal Finance Management System that brings expense tracking, income management, budgets, investments, analytics, and machine-learning-assisted guidance into one responsive application.',
  Objective: 'The objective is to help individuals organise day-to-day finances, identify spending patterns, stay within category-based budgets, and make better-informed financial decisions.',
  'Proposed System': 'The proposed platform records transactions and income, classifies expenses, monitors budgets, tracks investment portfolios, visualises financial trends, and issues alerts.',
  Architecture: 'The system uses a responsive presentation layer, an application layer for authentication and business rules, and data and analytics services for persistence, analysis, and forecasting.',
  Modules: 'Core modules cover authentication, expense tracking, budget planning, income management, analytics, investment tracking, and notifications.',
  Technology: 'The technology stack covers the responsive web client, secure API, relational persistence, analytics, and machine-learning services.',
  'Evaluation & Findings': 'The paper evaluates functional coverage, performance, spending behaviour, financial self-efficacy, and automated categorisation accuracy. The reported results belong to the paper authors.',
  Discussion: 'The findings support low-effort automation and timely feedback while noting the importance of manual correction, consent, secure design, and independent security review.',
  Conclusion: 'The research concludes that a unified platform can combine transaction processing, budgeting, savings, income tracking, portfolio monitoring, and machine-learning analysis.',
  'Future Scope': 'Future directions include open-banking feeds, natural-language financial queries, expanded investment assistance, and longer-term studies.',
};

export function normalizePortfolioContent(content) {
  if (!content || typeof content !== 'object') return content;
  const hero = content.hero && typeof content.hero === 'object' ? content.hero : {};
  const social = content.social && typeof content.social === 'object' ? content.social : {};
  const blogs = Array.isArray(content.blogs) ? content.blogs : [];
  const normalizeAuthors = (authors) => Array.isArray(authors)
    ? authors.filter((author) => typeof author === 'string').map((author) => author.trim()).filter(Boolean)
    : typeof authors === 'string' ? authors.split(',').map((author) => author.trim()).filter(Boolean) : [];
  const sectionList = (sections) => Array.isArray(sections)
    ? sections
    : sections && typeof sections === 'object' ? Object.entries(sections).map(([heading, value]) => value && typeof value === 'object' ? { heading, ...value } : { heading, body: value }) : [];
  const normalizeSection = (section, index) => {
    if (typeof section === 'string') return { id: uid('section', section, index), heading: section, body: legacyResearchBodies[section] || '' };
    const safe = section && typeof section === 'object' ? section : {};
    const heading = typeof safe.heading === 'string' ? safe.heading : typeof safe.title === 'string' ? safe.title : `Section ${index + 1}`;
    const body = typeof safe.body === 'string' ? safe.body : typeof safe.content === 'string' ? safe.content : '';
    return { id: typeof safe.id === 'string' && safe.id ? safe.id : uid('section', heading, index), heading, body };
  };
  return {
    ...content,
    hero: {
      ...hero,
      roles: (Array.isArray(hero.roles) ? hero.roles : [hero.roleLine].filter(Boolean)).map((role, index) => typeof role === 'string' ? { id: uid('role', role, index), text: role, order: index + 1 } : role),
    },
    social: {
      email: social.email || '', github: social.github || '', linkedin: social.linkedin || '',
      leetcode: social.leetcode || LEETCODE_PROFILE_URL, resumeUrl: social.resumeUrl || '',
      customLinks: (Array.isArray(social.customLinks) ? social.customLinks : []).map((link, index) => ({ visible: true, order: index + 1, ...link })),
    },
    skillGroups: (Array.isArray(content.skillGroups) ? content.skillGroups : []).map((group, groupIndex) => ({
      ...group,
      visible: group.visible !== false,
      order: group.order ?? groupIndex + 1,
      skills: (Array.isArray(group.skills) ? group.skills : []).map((skill, index) => typeof skill === 'string'
        ? { id: uid(group.id || 'skill', skill, index), name: skill, visible: true, order: index + 1 }
        : { visible: true, order: index + 1, ...skill }),
    })),
    blogs: blogs.map((value, blogIndex) => {
      const blog = value && typeof value === 'object' ? value : {};
      return {
      ...blog, id: typeof blog.id === 'string' && blog.id ? blog.id : uid('blog', blog.title, blogIndex),
      visible: blog.visible !== false, order: Number.isInteger(blog.order) ? blog.order : blogIndex + 1,
      title: typeof blog.title === 'string' ? blog.title : '', type: typeof blog.type === 'string' ? blog.type : '',
      category: typeof blog.category === 'string' ? blog.category : '', summary: typeof blog.summary === 'string' ? blog.summary : '',
      authors: normalizeAuthors(blog.authors), institution: typeof blog.institution === 'string' ? blog.institution : '',
      pdfUrl: typeof blog.pdfUrl === 'string' ? blog.pdfUrl : '', date: typeof blog.date === 'string' ? blog.date : '',
      sections: sectionList(blog.sections).map(normalizeSection),
    }}),
    toraKnowledge: {
      ...content.toraKnowledge,
      additionalVerifiedFacts: (Array.isArray(content.toraKnowledge?.additionalVerifiedFacts) ? content.toraKnowledge.additionalVerifiedFacts : []).map((fact, index) => typeof fact === 'string'
        ? { id: uid('fact', fact, index), text: fact, order: index + 1 }
        : fact),
    },
  };
}
