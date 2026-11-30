import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language, translateText } from './translations';

const DYN_CACHE_KEY = 'giveback_dyn_i18n_v1';
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'TEXTAREA']);
const ATTR_NAMES = ['placeholder', 'title', 'aria-label'] as const;

interface TrackedString {
  orig: string;
  rendered: string;
}

function loadDynCache(): Record<string, Record<string, string>> {
  try {
    const raw = sessionStorage.getItem(DYN_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      sq: parsed?.sq && typeof parsed.sq === 'object' ? parsed.sq : {},
      mk: parsed?.mk && typeof parsed.mk === 'object' ? parsed.mk : {},
    };
  } catch {
    return { sq: {}, mk: {} };
  }
}

function saveDynCache(cache: Record<string, Record<string, string>>) {
  try {
    sessionStorage.setItem(DYN_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore quota errors
  }
}

function isSkippableElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.getAttribute('data-no-translate') === 'true') return true;
    cur = cur.parentElement;
  }
  return false;
}

function shouldAutoFetchTranslation(core: string): boolean {
  if (core.length < 4 || core.length > 900) return false;
  if (!/[a-zA-Z]{2,}/.test(core)) return false;
  // Skip URLs, emails, gift card codes, pure dates/numbers
  if (/^https?:\/\//i.test(core)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(core)) return false;
  if (/^GB-[A-Z0-9-]+$/i.test(core)) return false;
  if (/^[\d\s€$%.,:/+\-•|()]+$/.test(core)) return false;
  return true;
}

/**
 * Safely translates DOM text nodes & attributes across all pages and modals
 * without ever inserting, wrapping, or removing DOM nodes (preserving React fibers).
 */
export const DomTranslator: React.FC = () => {
  const { lang } = useLanguage();
  const textTrackRef = useRef<WeakMap<Text, TrackedString>>(new WeakMap());
  const attrTrackRef = useRef<WeakMap<Element, Record<string, TrackedString>>>(new WeakMap());
  const dynCacheRef = useRef<Record<string, Record<string, string>>>(loadDynCache());
  const inflightRef = useRef<Map<string, Promise<string | null>>>(new Map());
  const pendingNodesRef = useRef<Map<string, Set<Text>>>(new Map());
  const isApplyingRef = useRef<boolean>(false);
  const langRef = useRef<Language>(lang);

  langRef.current = lang;

  useEffect(() => {
    const root = document.getElementById('root') || document.body;
    let rafId: number | null = null;
    let cancelled = false;

    const resolveSync = (orig: string, activeLang: Language): { text: string; needsRemote: boolean } => {
      if (activeLang === 'en' || !orig.trim()) {
        return { text: orig, needsRemote: false };
      }

      const staticTranslated = translateText(orig, activeLang);
      if (staticTranslated !== orig) {
        return { text: staticTranslated, needsRemote: false };
      }

      const parts = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!parts) return { text: orig, needsRemote: false };
      const [, lead, core, trail] = parts;

      const cached = dynCacheRef.current[activeLang]?.[core];
      if (cached) {
        return { text: `${lead}${cached}${trail}`, needsRemote: false };
      }

      return { text: orig, needsRemote: shouldAutoFetchTranslation(core) };
    };

    const queueRemoteTranslation = (core: string, targetLang: Exclude<Language, 'en'>, node: Text) => {
      const cacheKey = `${targetLang}::${core}`;
      let waiters = pendingNodesRef.current.get(cacheKey);
      if (!waiters) {
        waiters = new Set();
        pendingNodesRef.current.set(cacheKey, waiters);
      }
      waiters.add(node);

      if (inflightRef.current.has(cacheKey)) return;

      const req = fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(core)}`
      )
        .then(async (res) => {
          if (!res.ok) return null;
          const data = await res.json();
          if (!Array.isArray(data?.[0])) return null;
          const joined = data[0].map((seg: any) => (Array.isArray(seg) ? seg[0] || '' : '')).join('').trim();
          return joined || null;
        })
        .catch(() => null)
        .then((translatedCore) => {
          inflightRef.current.delete(cacheKey);
          const waitingSet = pendingNodesRef.current.get(cacheKey);
          pendingNodesRef.current.delete(cacheKey);
          if (!translatedCore || cancelled) return null;

          if (!dynCacheRef.current[targetLang]) dynCacheRef.current[targetLang] = {};
          dynCacheRef.current[targetLang][core] = translatedCore;
          saveDynCache(dynCacheRef.current);

          if (langRef.current !== targetLang || !waitingSet) return translatedCore;

          isApplyingRef.current = true;
          try {
            waitingSet.forEach((txtNode) => {
              if (!txtNode.isConnected) return;
              const tracked = textTrackRef.current.get(txtNode);
              if (!tracked) return;
              const p = tracked.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
              if (!p || p[2] !== core) return;
              const nextFull = `${p[1]}${translatedCore}${p[3]}`;
              if (txtNode.data !== nextFull) {
                txtNode.data = nextFull;
              }
              tracked.rendered = nextFull;
            });
          } finally {
            isApplyingRef.current = false;
          }
          return translatedCore;
        });

      inflightRef.current.set(cacheKey, req);
    };

    const applyTranslations = () => {
      if (cancelled) return;
      const activeLang = langRef.current;
      isApplyingRef.current = true;

      try {
        // 1. Walk Text Nodes
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let cur: Node | null = walker.nextNode();
        while (cur) {
          const txtNode = cur as Text;
          if (!isSkippableElement(txtNode.parentElement)) {
            const currentVal = txtNode.data;
            let tracked = textTrackRef.current.get(txtNode);
            if (!tracked) {
              tracked = { orig: currentVal, rendered: currentVal };
              textTrackRef.current.set(txtNode, tracked);
            } else if (currentVal !== tracked.rendered) {
              // React updated the text content natively (back to English source)
              tracked.orig = currentVal;
              tracked.rendered = currentVal;
            }

            const { text: nextText, needsRemote } = resolveSync(tracked.orig, activeLang);
            if (currentVal !== nextText) {
              txtNode.data = nextText;
            }
            tracked.rendered = nextText;

            if (needsRemote && activeLang !== 'en') {
              const parts = tracked.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
              if (parts && parts[2]) {
                queueRemoteTranslation(parts[2], activeLang, txtNode);
              }
            }
          }
          cur = walker.nextNode();
        }

        // 2. Walk UI Attributes (placeholder, title, aria-label)
        const elements = root.querySelectorAll('[placeholder], [title], [aria-label]');
        elements.forEach((el) => {
          if (isSkippableElement(el)) return;
          let rec = attrTrackRef.current.get(el);
          if (!rec) {
            rec = {};
            attrTrackRef.current.set(el, rec);
          }

          ATTR_NAMES.forEach((attr) => {
            const val = el.getAttribute(attr);
            if (val === null) return;
            let tracked = rec![attr];
            if (!tracked) {
              tracked = { orig: val, rendered: val };
              rec![attr] = tracked;
            } else if (val !== tracked.rendered) {
              tracked.orig = val;
              tracked.rendered = val;
            }

            const { text: nextVal } = resolveSync(tracked.orig, activeLang);
            if (val !== nextVal) {
              el.setAttribute(attr, nextVal);
            }
            tracked.rendered = nextVal;
          });
        });
      } finally {
        isApplyingRef.current = false;
      }
    };

    const scheduleApply = () => {
      if (isApplyingRef.current || cancelled) return;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        applyTranslations();
      });
    };

    applyTranslations();

    const observer = new MutationObserver(() => {
      if (!isApplyingRef.current) {
        applyTranslations();
        scheduleApply();
      }
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    window.addEventListener('hashchange', scheduleApply);

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('hashchange', scheduleApply);
    };
  }, [lang]);

  return null;
};
