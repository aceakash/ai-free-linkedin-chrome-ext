const AI_KEYWORDS = [
  '\\bAI\\b',
  'A\\.I\\.',
  'artificial intelligence',
  '\\bChatGPT\\b',
  '\\bGPT\\b',
  '\\bLLMs?\\b',
  'machine learning',
  'deep learning',
  'generative AI',
  '\\bGenAI\\b',
  '\\bOpenAI\\b',
  '\\bClaude\\b',
  '\\bCopilot\\b',
  '\\bGemini\\b',
  'large language model',
];

const AI_REGEX = new RegExp(AI_KEYWORDS.join('|'), 'i');
const POST_SELECTOR = 'div.feed-shared-update-v2';
const PROCESSED_ATTR = 'data-ai-free-processed';

function hideAIPosts() {
  const posts = document.querySelectorAll(POST_SELECTOR);
  for (const post of posts) {
    if (post.hasAttribute(PROCESSED_ATTR)) continue;
    post.setAttribute(PROCESSED_ATTR, 'true');
    if (AI_REGEX.test(post.textContent)) {
      post.style.display = 'none';
    }
  }
}

hideAIPosts();

let debounceTimer;
const observer = new MutationObserver(() => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(hideAIPosts, 200);
});
observer.observe(document.body, { childList: true, subtree: true });
