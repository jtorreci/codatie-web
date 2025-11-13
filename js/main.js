/**
 * Main JavaScript for CODATIE Website
 */

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');

            // Animate hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            if (mainNav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Load latest news on homepage
    if (document.getElementById('newsContainer')) {
        loadLatestNews(3);
    }

    // Load all news on news page
    if (document.getElementById('allNewsContainer')) {
        loadAllNews();
    }
});

/**
 * Load latest news articles
 * @param {number} limit - Number of articles to load
 */
async function loadLatestNews(limit = 3) {
    const container = document.getElementById('newsContainer');

    try {
        const response = await fetch('news/news-index.json');
        if (!response.ok) {
            throw new Error('No se pudo cargar el índice de noticias');
        }

        const newsIndex = await response.json();

        // Sort by date (newest first)
        const sortedNews = newsIndex.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });

        // Get latest articles
        const latestNews = sortedNews.slice(0, limit);

        if (latestNews.length === 0) {
            container.innerHTML = '<p class="loading">No hay noticias disponibles.</p>';
            return;
        }

        // Render news cards
        container.innerHTML = '';
        latestNews.forEach(article => {
            container.appendChild(createNewsCard(article));
        });

    } catch (error) {
        console.error('Error loading news:', error);
        container.innerHTML = '<p class="loading">No se pudieron cargar las noticias.</p>';
    }
}

/**
 * Load all news articles with filtering
 */
async function loadAllNews() {
    const container = document.getElementById('allNewsContainer');

    try {
        const response = await fetch('../news/news-index.json');
        if (!response.ok) {
            throw new Error('No se pudo cargar el índice de noticias');
        }

        const newsIndex = await response.json();

        // Sort by date (newest first)
        const sortedNews = newsIndex.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });

        if (sortedNews.length === 0) {
            container.innerHTML = '<p class="loading">No hay noticias disponibles.</p>';
            return;
        }

        // Render all news cards
        container.innerHTML = '';
        sortedNews.forEach(article => {
            container.appendChild(createNewsCard(article, true));
        });

    } catch (error) {
        console.error('Error loading news:', error);
        container.innerHTML = '<p class="loading">No se pudieron cargar las noticias.</p>';
    }
}

/**
 * Create a news card element
 * @param {object} article - Article data
 * @param {boolean} fullPage - Whether this is on the full news page
 * @returns {HTMLElement} News card element
 */
function createNewsCard(article, fullPage = false) {
    const card = document.createElement('article');
    card.className = 'news-card';

    const header = document.createElement('div');
    header.className = 'news-card-header';

    const title = document.createElement('h3');
    title.className = 'news-card-title';
    title.textContent = article.title;

    const meta = document.createElement('div');
    meta.className = 'news-card-meta';

    const dateSpan = document.createElement('span');
    dateSpan.textContent = '📅 ' + MarkdownParser.formatDate(article.date);
    meta.appendChild(dateSpan);

    if (article.school) {
        const schoolSpan = document.createElement('span');
        schoolSpan.textContent = '🏛️ ' + article.school;
        meta.appendChild(schoolSpan);
    }

    header.appendChild(title);
    header.appendChild(meta);

    const content = document.createElement('div');
    content.className = 'news-card-content';

    const excerpt = document.createElement('p');
    excerpt.className = 'news-card-excerpt';
    excerpt.textContent = article.excerpt;
    content.appendChild(excerpt);

    if (article.tags && article.tags.length > 0) {
        const tagsContainer = document.createElement('div');
        tagsContainer.className = 'news-card-tags';
        article.tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'tag';
            tagSpan.textContent = tag;
            tagsContainer.appendChild(tagSpan);
        });
        content.appendChild(tagsContainer);
    }

    const footer = document.createElement('div');
    footer.className = 'news-card-footer';

    const readMore = document.createElement('a');
    readMore.className = 'read-more';
    readMore.href = fullPage ? `article.html?id=${article.id}` : `pages/article.html?id=${article.id}`;
    readMore.textContent = 'Leer más →';
    footer.appendChild(readMore);

    card.appendChild(header);
    card.appendChild(content);
    card.appendChild(footer);

    return card;
}

/**
 * Load and display a single article
 * @param {string} articleId - Article ID (filename without extension)
 */
async function loadArticle(articleId) {
    const container = document.getElementById('articleContent');

    try {
        // Load the markdown file
        const response = await fetch(`../news/articles/${articleId}.md`);
        if (!response.ok) {
            throw new Error('Artículo no encontrado');
        }

        const markdown = await response.text();
        const parsed = MarkdownParser.parse(markdown);

        // Display article
        if (parsed.metadata.title) {
            document.title = `${parsed.metadata.title} - CODATIE`;

            const titleElement = document.createElement('h1');
            titleElement.textContent = parsed.metadata.title;
            container.appendChild(titleElement);
        }

        // Display metadata
        if (parsed.metadata.date || parsed.metadata.school) {
            const metaDiv = document.createElement('div');
            metaDiv.className = 'article-meta';

            if (parsed.metadata.date) {
                const dateSpan = document.createElement('span');
                dateSpan.textContent = '📅 ' + MarkdownParser.formatDate(parsed.metadata.date);
                metaDiv.appendChild(dateSpan);
            }

            if (parsed.metadata.school) {
                const schoolSpan = document.createElement('span');
                schoolSpan.textContent = '🏛️ ' + parsed.metadata.school;
                metaDiv.appendChild(schoolSpan);
            }

            container.appendChild(metaDiv);
        }

        // Display tags
        if (parsed.metadata.tags && Array.isArray(parsed.metadata.tags)) {
            const tagsDiv = document.createElement('div');
            tagsDiv.className = 'article-tags';

            parsed.metadata.tags.forEach(tag => {
                const tagSpan = document.createElement('span');
                tagSpan.className = 'tag';
                tagSpan.textContent = tag;
                tagsDiv.appendChild(tagSpan);
            });

            container.appendChild(tagsDiv);
        }

        // Display article content
        const contentDiv = document.createElement('div');
        contentDiv.className = 'article-body';
        contentDiv.innerHTML = parsed.html;
        container.appendChild(contentDiv);

    } catch (error) {
        console.error('Error loading article:', error);
        container.innerHTML = '<p class="error">No se pudo cargar el artículo.</p>';
    }
}

// Get URL parameters helper
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}
