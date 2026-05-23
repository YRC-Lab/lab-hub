// 語言偏好自動切換
//
// 行為：
// 1. 使用者按右上角切換語言 → 寫入 localStorage
// 2. 之後訪問首頁 → 自動跳到偏好版本
// 3. 首訪者無偏好 → 偵測瀏覽器語言（en* → /en/，其他 → 預設中文）
// 4. 直接訪問特定語言 URL（例如朋友分享）→ 尊重 URL，記住該偏好
//
// 限制：只在客戶端執行，會有極短閃爍；無痕模式失效（沒有 localStorage 持久化）

const STORAGE_KEY = 'yrclab.preferredLocale';
const SUPPORTED_LOCALES = ['zh-Hant', 'en'];
const DEFAULT_LOCALE = 'zh-Hant';
const BASE_URL = '/lab-hub';

function detectLocaleFromUrl() {
  const path = window.location.pathname;
  const relative = path.startsWith(BASE_URL) ? path.slice(BASE_URL.length) : path;
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    if (relative === `/${locale}` || relative.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return DEFAULT_LOCALE;
}

function detectBrowserLocale() {
  const browserLang = navigator.language || navigator.userLanguage || '';
  if (browserLang.toLowerCase().startsWith('zh')) return 'zh-Hant';
  if (browserLang.toLowerCase().startsWith('en')) return 'en';
  return null;
}

function buildLocaleUrl(targetLocale, currentPath, currentLocale) {
  let pathWithoutBase = currentPath.startsWith(BASE_URL)
    ? currentPath.slice(BASE_URL.length)
    : currentPath;

  if (currentLocale !== DEFAULT_LOCALE) {
    pathWithoutBase = pathWithoutBase.replace(new RegExp(`^/${currentLocale}`), '');
  }

  if (!pathWithoutBase) pathWithoutBase = '/';

  const localePrefix = targetLocale === DEFAULT_LOCALE ? '' : `/${targetLocale}`;
  return `${BASE_URL}${localePrefix}${pathWithoutBase}${window.location.search}${window.location.hash}`;
}

function init() {
  if (typeof window === 'undefined' || !window.localStorage) return;

  const currentUrlLocale = detectLocaleFromUrl();
  const stored = localStorage.getItem(STORAGE_KEY);

  // 首訪者：用瀏覽器語言判斷
  if (!stored) {
    const browserLocale = detectBrowserLocale();
    if (browserLocale && browserLocale !== currentUrlLocale) {
      localStorage.setItem(STORAGE_KEY, browserLocale);
      const targetUrl = buildLocaleUrl(browserLocale, window.location.pathname, currentUrlLocale);
      if (targetUrl !== window.location.pathname + window.location.search + window.location.hash) {
        window.location.replace(targetUrl);
        return;
      }
    } else {
      // 沒偏好、瀏覽器語言不確定 → 記下當前 URL 語言作為偏好
      localStorage.setItem(STORAGE_KEY, currentUrlLocale);
    }
    return;
  }

  // 有偏好但 URL 不同 → 跳轉
  if (stored !== currentUrlLocale && SUPPORTED_LOCALES.includes(stored)) {
    const targetUrl = buildLocaleUrl(stored, window.location.pathname, currentUrlLocale);
    if (targetUrl !== window.location.pathname + window.location.search + window.location.hash) {
      window.location.replace(targetUrl);
      return;
    }
  }

  // URL 與偏好一致 → 不動作
}

// 攔截語言切換點擊事件，更新偏好
function watchLocaleSwitch() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === DEFAULT_LOCALE && (href === BASE_URL || href === `${BASE_URL}/`)) {
        localStorage.setItem(STORAGE_KEY, DEFAULT_LOCALE);
        return;
      }
      if (href.startsWith(`${BASE_URL}/${locale}`)) {
        localStorage.setItem(STORAGE_KEY, locale);
        return;
      }
    }
  }, true);
}

if (typeof window !== 'undefined') {
  init();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watchLocaleSwitch);
  } else {
    watchLocaleSwitch();
  }
}

export default {};
