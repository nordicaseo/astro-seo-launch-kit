// The crawlers the auditor checks by name.
//
// kind:
//   search      a search engine. A block removes the site from that engine.
//   ai-search   an AI assistant's search or user-requested fetch. A block stops
//               the assistant from reading or citing the site.
//   ai-training collects data for model training. A block is a valid choice and
//               does not remove the site from AI search.
//
// `token` is the name used in robots.txt. `ua` is the request header the bot
// sends (version numbers change; firewalls match on the token). A bot with no
// `ua` is a robots.txt control only and never sends requests under that name.
//
// Sources: Google Search Central (crawlers), OpenAI "Overview of OpenAI
// crawlers", Anthropic help center (ClaudeBot, Claude-User, Claude-SearchBot),
// Perplexity "Perplexity crawlers".
export const BOTS = [
  { token: 'Googlebot', label: 'Google Search', kind: 'search',
    ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
  { token: 'Bingbot', label: 'Bing (also feeds Copilot and ChatGPT search)', kind: 'search',
    ua: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)' },

  { token: 'OAI-SearchBot', label: 'ChatGPT search', kind: 'ai-search',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot' },
  { token: 'ChatGPT-User', label: 'ChatGPT (a user asked it to open the page)', kind: 'ai-search',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot' },
  { token: 'PerplexityBot', label: 'Perplexity search', kind: 'ai-search',
    ua: 'Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)' },
  { token: 'Perplexity-User', label: 'Perplexity (a user asked it to open the page)', kind: 'ai-search',
    ua: 'Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)' },
  { token: 'Claude-SearchBot', label: 'Claude search', kind: 'ai-search',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)' },
  { token: 'Claude-User', label: 'Claude (a user asked it to open the page)', kind: 'ai-search',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +https://www.anthropic.com)' },

  { token: 'GPTBot', label: 'OpenAI model training', kind: 'ai-training',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot' },
  { token: 'ClaudeBot', label: 'Anthropic model training', kind: 'ai-training',
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)' },
  { token: 'Google-Extended', label: 'Google Gemini training control', kind: 'ai-training', ua: null },
  { token: 'Applebot-Extended', label: 'Apple AI training control', kind: 'ai-training', ua: null },
  { token: 'CCBot', label: 'Common Crawl (used for AI training)', kind: 'ai-training',
    ua: 'CCBot/2.0 (https://commoncrawl.org/faq/)' },
];

/** The bots the firewall probe sends a request as (one request each). */
export const PROBE_BOTS = BOTS.filter((b) => b.ua && ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot', 'GPTBot', 'ClaudeBot'].includes(b.token));

/** A normal desktop browser, used as the baseline for the firewall probe. */
export const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
