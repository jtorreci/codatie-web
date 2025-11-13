/**
 * Simple Markdown Parser
 * Parses markdown with metadata support for news articles
 */

class MarkdownParser {
    /**
     * Parse markdown content with metadata
     * @param {string} content - Raw markdown content
     * @returns {object} Parsed content with metadata and HTML
     */
    static parse(content) {
        const { metadata, markdown } = this.extractMetadata(content);
        const html = this.markdownToHtml(markdown);

        return {
            metadata,
            html,
            excerpt: this.generateExcerpt(markdown)
        };
    }

    /**
     * Extract metadata from markdown frontmatter
     * @param {string} content - Raw markdown content
     * @returns {object} Metadata and remaining markdown
     */
    static extractMetadata(content) {
        const metadataRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
        const match = content.match(metadataRegex);

        if (!match) {
            return { metadata: {}, markdown: content };
        }

        const metadataString = match[1];
        const markdown = match[2];
        const metadata = {};

        // Parse YAML-like metadata
        metadataString.split('\n').forEach(line => {
            const colonIndex = line.indexOf(':');
            if (colonIndex > -1) {
                const key = line.substring(0, colonIndex).trim();
                let value = line.substring(colonIndex + 1).trim();

                // Remove quotes if present
                value = value.replace(/^["']|["']$/g, '');

                // Handle arrays (tags, etc.)
                if (value.startsWith('[') && value.endsWith(']')) {
                    value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
                }

                metadata[key] = value;
            }
        });

        return { metadata, markdown };
    }

    /**
     * Convert markdown to HTML
     * @param {string} markdown - Markdown text
     * @returns {string} HTML string
     */
    static markdownToHtml(markdown) {
        let html = markdown;

        // Headers
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

        // Bold
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');

        // Italic
        html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
        html = html.replace(/_(.*?)_/g, '<em>$1</em>');

        // Links
        html = html.replace(/\[([^\]]+)\]\(([^\)]+)\)/g, '<a href="$2">$1</a>');

        // Images
        html = html.replace(/!\[([^\]]*)\]\(([^\)]+)\)/g, '<img src="$2" alt="$1" />');

        // Code blocks
        html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>');

        // Inline code
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

        // Lists
        html = html.replace(/^\* (.+)$/gim, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

        html = html.replace(/^\d+\. (.+)$/gim, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, function(match) {
            if (!match.startsWith('<ul>')) {
                return '<ol>' + match + '</ol>';
            }
            return match;
        });

        // Blockquotes
        html = html.replace(/^> (.+)$/gim, '<blockquote>$1</blockquote>');

        // Horizontal rules
        html = html.replace(/^---$/gim, '<hr />');

        // Paragraphs
        html = html.split('\n\n').map(para => {
            para = para.trim();
            if (para && !para.startsWith('<')) {
                return '<p>' + para + '</p>';
            }
            return para;
        }).join('\n');

        return html;
    }

    /**
     * Generate excerpt from markdown
     * @param {string} markdown - Markdown text
     * @param {number} length - Maximum length
     * @returns {string} Plain text excerpt
     */
    static generateExcerpt(markdown, length = 150) {
        // Remove markdown syntax
        let text = markdown
            .replace(/^#+\s+/gm, '') // headers
            .replace(/\*\*([^*]+)\*\*/g, '$1') // bold
            .replace(/\*([^*]+)\*/g, '$1') // italic
            .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // links
            .replace(/```[\s\S]*?```/g, '') // code blocks
            .replace(/`([^`]+)`/g, '$1') // inline code
            .replace(/^\* /gm, '') // list items
            .replace(/^\d+\. /gm, ''); // numbered lists

        // Get first paragraph or sentences
        text = text.split('\n\n')[0] || text;
        text = text.replace(/\n/g, ' ').trim();

        if (text.length > length) {
            text = text.substring(0, length).trim() + '...';
        }

        return text;
    }

    /**
     * Format date string
     * @param {string} dateString - Date in YYYY-MM-DD format
     * @returns {string} Formatted date
     */
    static formatDate(dateString) {
        const months = [
            'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
            'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
        ];

        const date = new Date(dateString + 'T00:00:00');
        const day = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear();

        return `${day} de ${month} de ${year}`;
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MarkdownParser;
}
