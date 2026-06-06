// Get references to DOM elements
const markdownInput = document.getElementById('markdown-input');
const htmlOutput = document.getElementById('html-output');
const preview = document.getElementById('preview');

// Function to convert markdown to HTML (no parameters - reads from input)
function convertMarkdown() {
    let html = markdownInput.value;
    
    // Headers (h1-h3) - must be at start of line (with optional leading spaces)
    html = html.replace(/^(\s*)###\s+(.+)$/gm, '$1<h3>$2</h3>');
    html = html.replace(/^(\s*)##\s+(.+)$/gm, '$1<h2>$2</h2>');
    html = html.replace(/^(\s*)#\s+(.+)$/gm, '$1<h1>$2</h1>');
    
    // Bold (**text** or __text__) - process before italic to avoid conflicts
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
    
    // Italic (*text* or _text_)
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/_(.+?)_/g, '<em>$1</em>');
    
    // Images ![alt](url) - process before links
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');
    
    // Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    
    // Blockquotes (> text) - must be at start of line (with optional leading spaces)
    html = html.replace(/^(\s*)>\s+(.+)$/gm, '$1<blockquote>$2</blockquote>');
    
    return html;
}

// Function to update the output displays
function updateOutput() {
    const htmlText = convertMarkdown();
    
    // Display the raw HTML as text
    htmlOutput.textContent = htmlText;
    
    // Display the rendered HTML preview
    preview.innerHTML = htmlText;
}

// Add event listener to update output when user types
markdownInput.addEventListener('input', updateOutput);

// Initial update on page load
updateOutput();