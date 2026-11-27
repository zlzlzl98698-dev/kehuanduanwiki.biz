import { defineConfig, type HeadConfig } from 'vitepress';
import { navPillars } from './config/nav';
import { sidebar } from './config/sidebar';
import { breadcrumbLabelMap, indexedBreadcrumbDirs } from './config/breadcrumbs';

const SITE_URL = 'https://kehuanduanwiki.biz';
const SITE_NAME = '客户端百科 (Client Wiki)';

/**
 * 搜索引擎站长平台验证 Meta 预留（在构建环境变量中传入或直接填入，留空则不输出虚假占位码）：
 * - GOOGLE_SITE_VERIFICATION -> <meta name="google-site-verification" ...>
 * - BING_SITE_VERIFICATION   -> <meta name="msvalidate.01" ...>
 * - SHENMA_SITE_VERIFICATION -> <meta name="shenma-site-verification" ...>
 * - BAIDU_SITE_VERIFICATION  -> <meta name="baidu-site-verification" ...>
 */
const buildEnv =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {};

const SITE_VERIFICATION_HEAD: HeadConfig[] = (
  [
    ['google-site-verification', buildEnv.GOOGLE_SITE_VERIFICATION || ''],
    ['msvalidate.01', buildEnv.BING_SITE_VERIFICATION || ''],
    ['shenma-site-verification', buildEnv.SHENMA_SITE_VERIFICATION || ''],
    ['baidu-site-verification', buildEnv.BAIDU_SITE_VERIFICATION || '']
  ] as const
)
  .filter(([, content]) => content.trim().length > 0)
  .map(([name, content]) => ['meta', { name, content: content.trim() }]);

export default defineConfig({
  lang: 'zh-CN',
  title: '客户端百科',
  titleTemplate: ':title — 客户端百科',
  description:
    '简体中文网络客户端软件百科、官方下载导航、软件版本档案、客户端兼容性数据库、技术使用文档与机场品牌独立评测平台。',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => {
      return items.filter((item) => {
        const u = item.url || '';
        return !u.includes('404') && !u.includes('/draft') && !u.includes('/reports');
      });
    }
  },
  markdown: {
    config: (md) => {
      const stopTagPrefixes = [
        '<Related',
        '<Affiliate',
        '<Source',
        '<Brand',
        '<Client',
        '<Download',
        '<PlanTable',
        '<SpeedChart'
      ];
      md.core.ruler.push('cw_faq_details', (state) => {
        const tokens = state.tokens;
        const out: typeof tokens = [];
        let inFaqSection = false;
        let faqItemOpen = false;

        const makeHtml = (html: string) => {
          const tok = new state.Token('html_block', '', 0);
          tok.content = html;
          return tok;
        };

        const closeFaqItem = () => {
          if (faqItemOpen) {
            out.push(makeHtml('\n</div>\n</details>\n'));
            faqItemOpen = false;
          }
        };

        for (let i = 0; i < tokens.length; i++) {
          const t = tokens[i];

          if (t.type === 'heading_open' && t.tag === 'h2') {
            closeFaqItem();
            const headingText = String(tokens[i + 1]?.content || '');
            inFaqSection = /常见问题/.test(headingText);
            out.push(t);
            continue;
          }

          if (inFaqSection && t.type === 'html_block') {
            const trimmed = String(t.content || '').trim();
            if (stopTagPrefixes.some((p) => trimmed.startsWith(p))) {
              closeFaqItem();
              inFaqSection = false;
              out.push(t);
              continue;
            }
          }

          if (
            inFaqSection &&
            t.type === 'heading_open' &&
            t.tag === 'h3' &&
            tokens[i + 1]?.type === 'inline' &&
            tokens[i + 2]?.type === 'heading_close'
          ) {
            closeFaqItem();
            out.push(makeHtml('<details class="cw-faq-item" open>\n<summary class="cw-faq-q">\n'));
            out.push(t, tokens[i + 1], tokens[i + 2]);
            out.push(makeHtml('\n</summary>\n<div class="cw-faq-a">\n'));
            faqItemOpen = true;
            i += 2;
            continue;
          }

          out.push(t);
        }

        closeFaqItem();
        state.tokens = out;
      });
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/images/avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#3B5BDB' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/avatar.webp` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/images/avatar.webp` }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '客户端百科 RSS', href: '/feed.xml' }],
    ...SITE_VERIFICATION_HEAD
  ],
  themeConfig: {
    logo: { src: '/images/avatar.webp', alt: '客户端百科 Logo' },
    siteTitle: '客户端百科',
    nav: navPillars.map((p) => ({
      text: p.text,
      link: p.link,
      activeMatch: p.activeMatch
    })),
    sidebar,
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最近更新'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目目录',
    darkModeSwitchLabel: '外观',
    footer: {
      message:
        '客户端百科 (Client Wiki) — 独立中文网络客户端软件知识库与兼容研究平台 · 部分品牌页面包含推广链接，仅作披露不影响客观技术资料',
      copyright: '© 2026 kehuanduanwiki.biz · 内容遵循编辑核实规范'
    }
  },
  transformPageData(pageData) {
    const formatIsoDate = (val: unknown): string => {
      if (val instanceof Date) return val.toISOString().slice(0, 10);
      const s = String(val || '2026-11-26');
      return s.length >= 10 ? s.slice(0, 10) : s;
    };

    const fm = pageData.frontmatter || {};
    const rel = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    const canonicalPath = rel === '' ? '/' : `/${rel}`;
    const is404 = canonicalPath === '/404' || pageData.relativePath === '404.md';
    const isNoindex = is404 || Boolean(fm.noindex) || Boolean(fm.draft);
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const schemaType = fm.schemaType || (canonicalPath === '/' ? 'WebSite' : 'Article');
    const pageTitle = fm.title || pageData.title || SITE_NAME;
    const pageDesc = fm.description || pageData.description || '';
    const pubIso = formatIsoDate(fm.pubDate);
    const modIso = formatIsoDate(fm.updatedDate || fm.pubDate);

    const head: HeadConfig[] = [];
    if (!is404) {
      head.push(['link', { rel: 'canonical', href: canonicalUrl }]);
      head.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    }
    head.push(['meta', { name: 'robots', content: isNoindex ? 'noindex, nofollow' : 'index, follow' }]);
    head.push([
      'meta',
      {
        property: 'og:type',
        content: !is404 && (schemaType === 'Article' || schemaType === 'TechArticle') ? 'article' : 'website'
      }
    ]);
    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    head.push(['meta', { property: 'og:description', content: pageDesc }]);
    head.push(['meta', { name: 'twitter:title', content: pageTitle }]);
    head.push(['meta', { name: 'twitter:description', content: pageDesc }]);
    if (!is404 && (schemaType === 'Article' || schemaType === 'TechArticle')) {
      head.push(['meta', { property: 'article:published_time', content: pubIso }]);
      head.push(['meta', { property: 'article:modified_time', content: modIso }]);
      head.push(['meta', { property: 'article:author', content: fm.author || '客户端百科编辑研究组' }]);
    }

    // Build structured JSON-LD matching visible page content
    const schemas: Record<string, unknown>[] = [];

    if (is404) {
      // Do not emit structured schemas on 404 fallback page
    } else if (canonicalPath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/avatar.webp`
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'zh-CN',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      });
    } else {
      const segments = canonicalPath.split('/').filter(Boolean);
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ];
      let acc = '';
      segments.forEach((seg, idx) => {
        acc += `/${seg}`;
        const isLast = idx === segments.length - 1;
        const relDir = acc.slice(1);
        if (!isLast && !indexedBreadcrumbDirs.has(relDir)) {
          return;
        }
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name: isLast
            ? String(fm.shortTitle || fm.title || breadcrumbLabelMap[seg] || seg)
            : (breadcrumbLabelMap[seg] || seg),
          item: `${SITE_URL}${acc}${isLast ? '' : '/'}`
        });
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      });

      if (schemaType === 'SoftwareApplication' && fm.softwareName) {
        const sw: Record<string, unknown> = {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: fm.softwareName,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: Array.isArray(fm.operatingSystems)
            ? fm.operatingSystems.join(', ')
            : fm.operatingSystems || 'Windows, macOS, Linux',
          url: canonicalUrl,
          author: {
            '@type': 'Organization',
            name: fm.softwareDeveloper || '开源社区 / 软件开发商'
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL
          }
        };
        if (fm.softwareVersion && !String(fm.softwareVersion).includes('待核实')) {
          sw.softwareVersion = fm.softwareVersion;
        }
        if (fm.officialDownloadUrl && String(fm.officialDownloadUrl).startsWith('http')) {
          sw.downloadUrl = fm.officialDownloadUrl;
        }
        schemas.push(sw);
      } else if (schemaType === 'CollectionPage') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: fm.title || pageData.title,
          description: fm.description || '',
          url: canonicalUrl,
          inLanguage: 'zh-CN',
          datePublished: formatIsoDate(fm.pubDate),
          dateModified: formatIsoDate(fm.updatedDate || fm.pubDate),
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL
          }
        });
        if (Array.isArray(fm.itemList) && fm.itemList.length > 0) {
          schemas.push({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: fm.title || pageData.title,
            itemListElement: fm.itemList.map((it: { name: string; url: string }, idx: number) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: it.name,
              url: it.url.startsWith('http') ? it.url : `${SITE_URL}${it.url}`
            }))
          });
        }
      } else {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': schemaType === 'TechArticle' ? 'TechArticle' : 'Article',
          headline: fm.title || pageData.title,
          description: fm.description || '',
          datePublished: formatIsoDate(fm.pubDate),
          dateModified: formatIsoDate(fm.updatedDate || fm.pubDate),
          inLanguage: 'zh-CN',
          author: {
            '@type': 'Organization',
            name: fm.author || '客户端百科编辑研究组'
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL
          },
          mainEntityOfPage: canonicalUrl
        });
      }

      if (Array.isArray(fm.faq) && fm.faq.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: fm.faq.map((q: { q: string; a: string }) => ({
            '@type': 'Question',
            name: q.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: q.a
            }
          }))
        });
      }
    }

    for (const s of schemas) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)]);
    }

    pageData.frontmatter.head = [...(fm.head || []), ...head];
  }
});
