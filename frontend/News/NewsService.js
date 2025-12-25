// newsService.js - API abstraction and mock data service
// Handles integration with newsdata.io or worldnewsapi.com (frontend only)

// ========================================
// CONFIGURATION
// ========================================

const NEWS_API_CONFIG = {
  // Set your preferred API provider: 'newsdata' or 'worldnews'
  provider: 'newsdata', // Change to 'worldnews' if using worldnewsapi.com
  
  // API Keys - Set these in your environment or directly here for testing
  // IMPORTANT: In production, use environment variables
  newsdataApiKey: process.env.NEWSDATA_API_KEY || 'YOUR_NEWSDATA_API_KEY',
  worldnewsApiKey: process.env.WORLDNEWS_API_KEY || 'YOUR_WORLDNEWS_API_KEY',
  
  // Education-related keywords for filtering
  educationKeywords: [
    'education', 'school', 'university', 'student', 'teacher', 'exam',
    'UNEB', 'UCE', 'UACE', 'scholarship', 'learning', 'classroom',
    'curriculum', 'academic', 'college', 'diploma', 'degree', 'tuition',
    'ministry of education', 'primary school', 'secondary school',
    'vocational', 'training', 'literacy', 'graduation', 'admission'
  ],
  
  // Cache settings (in-memory)
  cacheEnabled: true,
  cacheDuration: 5 * 60 * 1000, // 5 minutes
};

// In-memory cache
let newsCache = {
  data: [],
  timestamp: null,
};

// ========================================
// MOCK DATA (Fallback)
// ========================================

const MOCK_NEWS_DATA = [
  {
    id: 'mock-1',
    title: 'UNEB Announces 2024 UCE Examination Timetable for All Candidates',
    description: 'The Uganda National Examinations Board has released the detailed examination schedule for Uganda Certificate of Education candidates across the country.',
    summary: 'UNEB releases UCE 2024 timetable with examinations starting November 1st. All candidates must report to centers by 7:30 AM daily.',
    content: 'The Uganda National Examinations Board (UNEB) has officially announced the comprehensive examination timetable for the 2024 Uganda Certificate of Education (UCE) examinations. According to the board, examinations will commence on November 1st, 2024, and candidates are required to report to their respective examination centers by 7:30 AM each day. The timetable covers all compulsory and optional subjects, with special provisions for candidates with disabilities.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    source: 'Ministry of Education Uganda',
    url: 'https://education.go.ug/uneb-2024-timetable',
    publishedAt: new Date().toISOString(),
    category: 'Examinations',
  },
  {
    id: 'mock-2',
    title: 'Makerere University Launches Free Online Courses for Rural Students',
    description: 'In a groundbreaking initiative, Makerere University announces scholarship program offering free online education to students in rural communities.',
    summary: 'Makerere University partners with telecoms to provide free data and devices for rural students to access online courses in STEM subjects.',
    content: 'Makerere University has launched an ambitious program to bridge the education gap between urban and rural areas by offering free online courses to students in underserved communities. The initiative, supported by major telecommunications companies, will provide free internet data and learning devices to qualified students. The program focuses on STEM subjects and aims to reach over 10,000 students in its first year.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    source: 'Makerere University Press',
    url: 'https://mak.ac.ug/free-online-courses',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    category: 'Higher Education',
  },
  {
    id: 'mock-3',
    title: 'Government Announces Tuition Support for Science Students',
    description: 'The Ministry of Education has unveiled a new subsidy program targeting students pursuing science and technology courses at tertiary institutions.',
    summary: 'New government subsidy covers 60% of tuition fees for science, engineering, and technology students at public universities.',
    content: 'The Ugandan government has introduced a comprehensive tuition support program aimed at encouraging more students to pursue careers in science, technology, engineering, and mathematics. The subsidy will cover up to 60% of tuition fees for eligible students enrolled in accredited public universities. Education Minister Janet Museveni emphasized the importance of STEM education for national development during the announcement.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
    source: 'New Vision Uganda',
    url: 'https://newvision.co.ug/tuition-support',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    category: 'Government Policy',
  },
  {
    id: 'mock-4',
    title: 'Primary Schools Report Improved Literacy Rates After New Curriculum',
    description: 'Recent assessment shows significant improvement in reading and writing skills among P3 students following the implementation of the revised curriculum.',
    summary: 'Literacy rates among primary three students increased by 23% since the new competence-based curriculum was introduced.',
    content: 'The National Curriculum Development Centre reports remarkable progress in literacy rates among primary school students. Assessment data reveals a 23% improvement in reading and writing proficiency among Primary Three students since the introduction of the competence-based curriculum two years ago. Teachers attribute the success to the curriculum\'s focus on practical learning and mother-tongue instruction in early years.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    source: 'Daily Monitor',
    url: 'https://monitor.co.ug/literacy-improvement',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    category: 'Primary Education',
  },
  {
    id: 'mock-5',
    title: 'Tech Company Donates 500 Computers to Rural Schools',
    description: 'A leading technology firm has donated computers and internet connectivity equipment to 25 rural schools across Uganda as part of digital literacy initiative.',
    summary: 'Donation includes computers, printers, and internet routers to help bridge the digital divide in rural education.',
    content: 'In a significant boost to rural education, MTN Uganda has donated 500 computers and internet connectivity equipment to 25 schools in underserved regions. The donation is part of the company\'s corporate social responsibility program aimed at promoting digital literacy. Each school will receive 20 computers, printers, and wireless internet routers, along with a year of free internet service.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    source: 'MTN Uganda Foundation',
    url: 'https://mtn.co.ug/school-donation',
    publishedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    category: 'Technology',
  },
];

// ========================================
// API INTEGRATION FUNCTIONS
// ========================================

/**
 * Fetch education news from configured API
 * @param {number} page - Page number for pagination
 * @returns {Promise<Array>} Array of news articles
 */
export const fetchEducationNews = async (page = 1) => {
  // Check cache first
  if (NEWS_API_CONFIG.cacheEnabled && newsCache.data.length > 0) {
    const cacheAge = Date.now() - newsCache.timestamp;
    if (cacheAge < NEWS_API_CONFIG.cacheDuration) {
      return newsCache.data;
    }
  }

  try {
    let articles = [];

    if (NEWS_API_CONFIG.provider === 'newsdata') {
      articles = await fetchFromNewsdata(page);
    } else if (NEWS_API_CONFIG.provider === 'worldnews') {
      articles = await fetchFromWorldNews(page);
    } else {
      throw new Error('Invalid API provider configured');
    }

    // Filter for education-related content
    const educationNews = filterEducationContent(articles);

    // Sort by date (latest first)
    educationNews.sort((a, b) => {
      const dateA = new Date(a.publishedAt || a.date);
      const dateB = new Date(b.publishedAt || b.date);
      return dateB - dateA;
    });

    // Update cache
    if (NEWS_API_CONFIG.cacheEnabled && page === 1) {
      newsCache = {
        data: educationNews,
        timestamp: Date.now(),
      };
    }

    return educationNews;
  } catch (error) {
    console.warn('API fetch failed, using mock data:', error.message);
    // Return mock data as fallback
    return MOCK_NEWS_DATA;
  }
};

/**
 * Fetch from newsdata.io
 */
const fetchFromNewsdata = async (page) => {
  const apiKey = NEWS_API_CONFIG.newsdataApiKey;
  const query = NEWS_API_CONFIG.educationKeywords.slice(0, 5).join(' OR ');
  
  const url = `https://newsdata.io/api/1/news?apikey=${apiKey}&q=${encodeURIComponent(query)}&country=ug&language=en&page=${page}`;

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Newsdata API error: ${response.status}`);
  }

  const data = await response.json();

  return data.results.map((article, index) => ({
    id: article.article_id || `newsdata-${page}-${index}`,
    title: article.title,
    description: article.description,
    summary: article.description,
    content: article.content,
    image: article.image_url,
    source: article.source_id,
    url: article.link,
    publishedAt: article.pubDate,
    category: article.category?.[0] || 'Education',
  }));
};

/**
 * Fetch from worldnewsapi.com
 */
const fetchFromWorldNews = async (page) => {
  const apiKey = NEWS_API_CONFIG.worldnewsApiKey;
  const query = NEWS_API_CONFIG.educationKeywords.slice(0, 3).join(',');
  
  const url = `https://api.worldnewsapi.com/search-news?text=${encodeURIComponent(query)}&source-countries=ug&language=en&number=10&offset=${(page - 1) * 10}&api-key=${apiKey}`;

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`WorldNews API error: ${response.status}`);
  }

  const data = await response.json();

  return data.news.map((article, index) => ({
    id: article.id || `worldnews-${page}-${index}`,
    title: article.title,
    description: article.text?.substring(0, 200),
    summary: article.summary,
    content: article.text,
    image: article.image,
    source: article.source,
    url: article.url,
    publishedAt: article.publish_date,
    category: 'Education',
  }));
};

/**
 * Filter articles for education-related content
 */
const filterEducationContent = (articles) => {
  return articles.filter((article) => {
    const searchText = `${article.title} ${article.description || ''} ${article.content || ''}`.toLowerCase();
    return NEWS_API_CONFIG.educationKeywords.some((keyword) =>
      searchText.includes(keyword.toLowerCase())
    );
  });
};

/**
 * Search through news articles
 * @param {string} query - Search query
 * @param {Array} articles - Articles to search through
 * @returns {Promise<Array>} Filtered articles
 */
export const searchEducationNews = async (query, articles) => {
  const lowercaseQuery = query.toLowerCase().trim();

  if (!lowercaseQuery) {
    return articles;
  }

  return articles.filter((article) => {
    const searchableText = `
      ${article.title}
      ${article.description || ''}
      ${article.summary || ''}
      ${article.source || ''}
    `.toLowerCase();

    return searchableText.includes(lowercaseQuery);
  });
};

// ========================================
// MANGA GENERATION (MOCK AI)
// ========================================

/**
 * Generate manga-style story from article (Frontend Mock)
 * In production, this would call a backend AI service
 * @param {Object} article - News article object
 * @returns {Promise<Object>} Manga data structure
 */
export const generateMangaFromArticle = async (article) => {
  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mock manga generation logic
  const storyPanels = generateStoryPanels(article);

  return {
    id: `manga-${article.id}`,
    title: article.title,
    source: article.source,
    panels: storyPanels,
    generatedAt: new Date().toISOString(),
  };
};

/**
 * Generate manga panels from article content
 */
const generateStoryPanels = (article) => {
  // This is a mock implementation
  // In production, AI would analyze content and generate appropriate panels

  const panels = [];

  // Panel 1: Introduction/Setup
  panels.push({
    id: 'panel-1',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',
    text: `In the heart of Uganda, an important story unfolds about ${article.title.toLowerCase()}...`,
    speaker: 'Narrator',
    sceneType: 'OPENING',
  });

  // Panel 2: Main Character Introduction
  panels.push({
    id: 'panel-2',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600',
    text: 'Students and educators across the nation are affected by this development.',
    speaker: 'Narrator',
    sceneType: 'CHARACTER',
  });

  // Panel 3: The Conflict/Challenge
  panels.push({
    id: 'panel-3',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600',
    text: article.summary || article.description?.substring(0, 150),
    speaker: 'Key Information',
    sceneType: 'CONFLICT',
  });

  // Panel 4: Action/Development
  panels.push({
    id: 'panel-4',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
    text: 'Education leaders and policymakers are taking action to address the situation.',
    speaker: 'Narrator',
    sceneType: 'ACTION',
  });

  // Panel 5: Impact/Resolution
  panels.push({
    id: 'panel-5',
    imageUrl: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600',
    text: 'This development will impact thousands of students and shape the future of education in Uganda.',
    speaker: 'Narrator',
    sceneType: 'IMPACT',
  });

  // Panel 6: Call to Action/Conclusion
  panels.push({
    id: 'panel-6',
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600',
    text: 'Stay informed and be part of the change. Education is the key to our future!',
    speaker: 'Narrator',
    sceneType: 'CLOSING',
  });

  return panels;
};

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Clear cache manually
 */
export const clearNewsCache = () => {
  newsCache = {
    data: [],
    timestamp: null,
  };
};

/**
 * Check if education keyword exists in text
 */
export const isEducationRelated = (text) => {
  const lowercaseText = text.toLowerCase();
  return NEWS_API_CONFIG.educationKeywords.some((keyword) =>
    lowercaseText.includes(keyword.toLowerCase())
  );
};