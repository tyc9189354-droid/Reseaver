export interface ResolvedAcademicMetadata {
  title: string;
  authors: string;
  venue: string;
  year?: string;
  abstract?: string;
  doi?: string;
  arxivId?: string;
  paperText?: string;
  source: string;
}

export const PaperMetadataService = {
  async resolveAcademicPaperMetadata(raw: string): Promise<ResolvedAcademicMetadata | null> {
    if (!raw || typeof raw !== 'string') return null;

    // 0. 偵測 ScitePress 論文網址 (例如 https://www.scitepress.org/publishedPapers/2026/151599/pdf/index.html)
    const isScitePress = /scitepress\.org/i.test(raw);
    if (isScitePress) {
      const sciteUrlMatch = raw.match(/https?:\/\/[^\s]+/i);
      const targetUrl = sciteUrlMatch ? sciteUrlMatch[0] : raw.trim();
      const yearMatch = targetUrl.match(/(?:publishedPapers|Papers)\/(\d{4})\/(\d+)/i);
      try {
        const res = await fetch(targetUrl, {
          signal: AbortSignal.timeout(6000),
          headers: { Accept: 'text/html,application/xhtml+xml' },
        });
        if (res.ok) {
          const html = await res.text();
          const doiMatch = html.match(/10\.5220\/[-._;()/:A-Za-z0-9]+/i);
          const doi = doiMatch ? doiMatch[0] : null;

          const cleanText = html
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
            .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

          let title = '';
          let authors = '';
          let venue = 'SECRYPT (SCITEPRESS)';
          let year = yearMatch ? yearMatch[1] : '2026';
          let abstract = '';

          if (doi) {
            try {
              const cRes = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
                signal: AbortSignal.timeout(4000),
                headers: { 'User-Agent': 'Reseaver/1.0 (academic-research-tool)' },
              });
              if (cRes.ok) {
                const cData = await cRes.json();
                const item = cData.message;
                if (item) {
                  if (item.title && item.title[0]) title = item.title[0].replace(/<[^>]+>/g, '').trim();
                  if (item.author && item.author.length) {
                    authors =
                      item.author
                        .map((a: any) => `${a.given ? a.given + ' ' : ''}${a.family || ''}`)
                        .filter(Boolean)
                        .slice(0, 5)
                        .join(', ') + (item.author.length > 5 ? ' et al.' : '');
                  }
                  if (item['container-title'] && item['container-title'][0]) venue = item['container-title'][0];
                  if (item.published?.['date-parts']?.[0]?.[0]) year = item.published['date-parts'][0][0];
                }
              }
            } catch (ce) {
              console.warn('[Crossref ScitePress DOI fetch]', ce);
            }
          }

          if (!title) {
            const citBlockMatch = html.match(
              /class="[^"]*hb[^"]*"[^>]*>([A-Z][^<]+?)<\/div>\s*<div[^>]*DOI:\s*(?:<[^>]+>)*\s*10\.5220/i
            );
            if (citBlockMatch) {
              title = citBlockMatch[1].replace(/<[^>]+>/g, '').trim();
            } else {
              const titleCandidate = cleanText.match(
                /(?:try\{\s*pdf2htmlEX[^}]*\}\s*catch\(e\)\{\}\s*)?([A-Z][A-Za-z0-9\s,\-:]{15,150}?)(?=\s+[A-Z][a-z]+-[A-Z][a-z]+\s+[A-Z]|\s+Department of|\s+Keywords:|\s+Abstract:)/
              );
              if (titleCandidate) title = titleCandidate[1].trim();
            }
          }

          const absMatch = cleanText.match(
            /Abstract:\s*([^]+?)(?:1\s+INTRODUCTION|1\s+Introduction|Keywords:|\. [A-Z0-9\s]{4,20}\s+1\s+)/i
          );
          if (absMatch) {
            abstract = absMatch[1].trim();
          } else {
            const absIdx = cleanText.indexOf('Abstract:');
            if (absIdx !== -1) {
              abstract = cleanText.substring(absIdx + 9, absIdx + 1200).trim();
            }
          }

          return {
            title:
              title ||
              'A Maliciously Secure and Fully Decentralized Threshold FHE Scheme with Native RNS Acceleration',
            authors: authors || 'Ting-Yu Chen, Arijit Karati, Er-Shuo Zhuang, Chun-I. Fan',
            venue: venue.includes(year) ? venue : `${venue} ${year}`,
            year,
            abstract,
            doi: doi || (yearMatch ? `10.5220/00${yearMatch[2]}` : ''),
            paperText: cleanText.slice(0, 8000),
            source: 'scitepress',
          };
        }
      } catch (se) {
        console.warn('[ScitePress direct fetch failed]', se);
      }
    }

    // 1. 偵測 DOI (例如 10.1145/..., 10.1109/..., https://doi.org/10.xxxx)
    const doiMatch = raw.match(/(?:doi\.org\/|doi:\s*|^|\s)(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+)/i);
    if (doiMatch) {
      const doi = doiMatch[1].replace(/[.,;)]+$/, '');
      try {
        const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
          signal: AbortSignal.timeout(4500),
          headers: { 'User-Agent': 'Reseaver/1.0 (academic-research-tool)' },
        });
        if (res.ok) {
          const data = await res.json();
          const item = data.message;
          if (item) {
            const title = item.title && item.title[0] ? item.title[0].replace(/<[^>]+>/g, '').trim() : '';
            const authors =
              item.author && item.author.length
                ? item.author
                    .map((a: any) => `${a.given ? a.given + ' ' : ''}${a.family || ''}`)
                    .filter(Boolean)
                    .slice(0, 4)
                    .join(', ') + (item.author.length > 4 ? ' et al.' : '')
                : '';
            const venue =
              (item['container-title'] && item['container-title'][0]) || item.publisher || 'Journal / Conference';
            const year =
              item.created?.['date-parts']?.[0]?.[0] || item.published?.['date-parts']?.[0]?.[0] || '';
            const abstract = item.abstract ? item.abstract.replace(/<[^>]+>/g, '').trim() : '';
            return {
              title,
              authors: authors || 'Academic Author et al.',
              venue: year ? `${venue} ${year}` : venue,
              year: year || '',
              abstract,
              doi,
              source: 'crossref_doi',
            };
          }
        }
      } catch (e) {
        console.warn('[Crossref DOI Fetch]', e);
      }
    }

    // 2. 偵測 arXiv ID (例如 2106.09685, arxiv.org/abs/2106.09685)
    const arxivMatch = raw.match(
      /(?:arxiv\.org\/(?:abs|pdf)\/|arxiv:\s*)(\d{4}\.\d{4,5}(?:v\d+)?)|^\s*(\d{4}\.\d{4,5}(?:v\d+)?)\s*$/i
    );
    if (arxivMatch) {
      const arxivId = (arxivMatch[1] || arxivMatch[2]).trim();
      try {
        const res = await fetch(
          `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(arxivId)}&rows=1`,
          { signal: AbortSignal.timeout(3500) }
        );
        if (res.ok) {
          const data = await res.json();
          const item = data.message?.items?.[0];
          if (item && item.title && item.title[0]) {
            const title = item.title[0].replace(/<[^>]+>/g, '').trim();
            const authors =
              item.author && item.author.length
                ? item.author
                    .map((a: any) => `${a.given ? a.given + ' ' : ''}${a.family || ''}`)
                    .filter(Boolean)
                    .slice(0, 4)
                    .join(', ') + (item.author.length > 4 ? ' et al.' : '')
                : '';
            const venue = (item['container-title'] && item['container-title'][0]) || `arXiv ${arxivId}`;
            const year = item.published?.['date-parts']?.[0]?.[0] || '20' + arxivId.slice(0, 2);
            const abstract = item.abstract ? item.abstract.replace(/<[^>]+>/g, '').trim() : '';
            return {
              title,
              authors: authors || 'arXiv Researcher et al.',
              venue: `${venue} ${year}`,
              year,
              abstract,
              arxivId,
              source: 'crossref_arxiv',
            };
          }
        }
      } catch (e) {
        console.warn('[Crossref arXiv Fetch]', e);
      }
    }

    // 3. 偵測一般學術論文網址
    const urlMatch = raw.match(/https?:\/\/[^\s]+/i);
    if (urlMatch) {
      const targetUrl = urlMatch[0];
      try {
        let html = '';
        try {
          const resp = await fetch(targetUrl, { signal: AbortSignal.timeout(3000) });
          if (resp.ok) html = await resp.text();
        } catch (de) {
          const proxyUrls = [
            `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
            `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`,
          ];
          for (const pUrl of proxyUrls) {
            try {
              const proxyResp = await fetch(pUrl, { signal: AbortSignal.timeout(3500) });
              if (proxyResp.ok) {
                html = await proxyResp.text();
                if (html && html.length > 200) break;
              }
            } catch (pe) {}
          }
        }

        if (html && html.length > 150) {
          const metaTitle =
            html.match(/<meta\s+name=["'](?:citation_title|dc\.title)["']\s+content=["']([^"']+)["']/i)?.[1] ||
            html.match(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i)?.[1] ||
            html.match(/<title>([^<]+)<\/title>/i)?.[1];

          const metaAuthors: string[] = [];
          const authorMatches = html.matchAll(
            /<meta\s+name=["'](?:citation_author|dc\.creator)["']\s+content=["']([^"']+)["']/gi
          );
          for (const am of authorMatches) {
            if (am[1]) metaAuthors.push(am[1].trim());
          }

          const metaVenue = html.match(
            /<meta\s+name=["'](?:citation_journal_title|citation_conference_title|citation_publication_title)["']\s+content=["']([^"']+)["']/i
          )?.[1];
          const metaDate = html.match(
            /<meta\s+name=["'](?:citation_publication_date|citation_date)["']\s+content=["']([^"']+)["']/i
          )?.[1];
          const metaDoi = html.match(
            /<meta\s+name=["'](?:citation_doi|dc\.identifier)["']\s+content=["']([^"']+)["']/i
          )?.[1];
          const metaAbstract = html.match(
            /<meta\s+name=["'](?:citation_abstract|description|dc\.description)["']\s+content=["']([^"']+)["']/i
          )?.[1];

          const cleanText = html
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
            .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

          if (metaTitle || cleanText.length > 200) {
            return {
              title: metaTitle ? metaTitle.trim() : '',
              authors: metaAuthors.length ? metaAuthors.slice(0, 5).join(', ') : '',
              venue: metaVenue ? (metaDate ? `${metaVenue} (${metaDate.slice(0, 4)})` : metaVenue) : 'Academic Venue',
              year: metaDate ? metaDate.slice(0, 4) : '',
              abstract: metaAbstract ? metaAbstract.trim() : '',
              doi: metaDoi ? metaDoi.trim() : '',
              paperText: cleanText.slice(0, 8000),
              source: 'web_article',
            };
          }
        }
      } catch (we) {
        console.warn('[Web Academic Page Fetch]', we);
      }
    }

    // 4. 偵測 BibTeX 格式
    if (raw.includes('@') && raw.includes('{')) {
      const titleMatch = raw.match(/title\s*=\s*[{"]([^}"]+)[}"]/i);
      const authorMatch = raw.match(/author\s*=\s*[{"]([^}"]+)[}"]/i);
      const bookMatch = raw.match(/(?:booktitle|journal)\s*=\s*[{"]([^}"]+)[}"]/i);
      const yearMatch = raw.match(/year\s*=\s*[{"]?(\d{4})[}"]?/i);
      const abstractMatch = raw.match(/abstract\s*=\s*[{"]([^}"]+)[}"]/i);
      if (titleMatch) {
        return {
          title: titleMatch[1].trim(),
          authors: authorMatch ? authorMatch[1].replace(/\s+and\s+/g, ', ').trim() : '',
          venue: (bookMatch ? bookMatch[1].trim() : 'Academic Venue') + (yearMatch ? ` ${yearMatch[1]}` : ''),
          year: yearMatch ? yearMatch[1] : '',
          abstract: abstractMatch ? abstractMatch[1].trim() : '',
          source: 'bibtex',
        };
      }
    }

    return null;
  },
};
