#!/usr/bin/env node
/**
 * Diagnostic audit for actual CSS sticky stages and page rhythm.
 * Usage: node scripts/qa-creative-rhythm.mjs <site-directory> [output-directory]
 *
 * This audit intentionally discovers computed position:sticky behavior instead
 * of trusting data-pin attributes. It is diagnostic: unexplained whitespace is
 * reported for creative review, not auto-failed by an arbitrary universal ratio.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export function chooseScrollTrack(stickyHeight, ancestorHeights, viewportHeight) {
  if (![stickyHeight, viewportHeight].every(Number.isFinite) || stickyHeight <= 0 || viewportHeight <= 0) return null;
  const candidates = (ancestorHeights || [])
    .filter((height) => Number.isFinite(height) && height >= stickyHeight + viewportHeight * 0.5)
    .sort((a, b) => a - b);
  if (!candidates.length) return null;
  const trackHeight = candidates[0];
  const scrollRangePx = Math.max(0, trackHeight - stickyHeight);
  return {
    trackHeight: Math.round(trackHeight),
    scrollRangePx: Math.round(scrollRangePx),
    viewportHeights: Math.round((scrollRangePx / viewportHeight) * 100) / 100
  };
}

export function isUnmarkedContentSticky(position, hasPinMarker, exempt) {
  return position === 'sticky' && !hasPinMarker && !exempt;
}

export function whitespaceNeedsReview(sectionHeight, maxChildGap, viewportHeight) {
  return Number.isFinite(sectionHeight) && Number.isFinite(maxChildGap)
    && Number.isFinite(viewportHeight)
    && sectionHeight >= viewportHeight * 1.5
    && maxChildGap >= viewportHeight * 0.65;
}

async function auditViewport(browser, pageUrl, viewport) {
  const page = await browser.newPage({ viewport, reducedMotion: 'no-preference' });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto(pageUrl, { waitUntil: 'load', timeout: 20000 });
  await page.waitForTimeout(900);

  const measured = await page.evaluate((viewportHeight) => {
    const visible = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden'
        && Number(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
    };
    const sticky = [...document.querySelectorAll('body *')].filter((element) => {
      return visible(element) && getComputedStyle(element).position === 'sticky';
    }).map((element) => {
      const rect = element.getBoundingClientRect();
      const ancestors = [];
      let parent = element.parentElement;
      while (parent && parent !== document.body) {
        const parentRect = parent.getBoundingClientRect();
        ancestors.push(Math.round(parentRect.height));
        parent = parent.parentElement;
      }
      const track = chooseTrackInPage(rect.height, ancestors, viewportHeight);
      const marker = !!element.closest('[data-pin]');
      const exempt = !!element.closest('header, nav, [role="banner"], [data-sticky-exempt]');
      const section = element.closest('section');
      return {
        selector: selectorFor(element),
        tag: element.tagName.toLowerCase(),
        section: section ? selectorFor(section) : null,
        stickyHeightPx: Math.round(rect.height),
        topPx: Math.round(rect.top),
        track,
        hasPinMarker: marker,
        exempt,
        unmarkedContentSticky: !marker && !exempt
      };
    });

    function selectorFor(element) {
      if (element.id) return '#' + element.id;
      const classes = typeof element.className === 'string'
        ? element.className.trim().split(/\\s+/).filter(Boolean).slice(0, 3)
        : [];
      return element.tagName.toLowerCase() + (classes.length ? '.' + classes.join('.') : '');
    }
    function chooseTrackInPage(stickyHeight, heights, vh) {
      const sorted = heights.filter((height) => height >= stickyHeight + vh * 0.5).sort((a, b) => a - b);
      if (!sorted.length) return null;
      const trackHeight = sorted[0];
      const range = Math.max(0, trackHeight - stickyHeight);
      return {
        trackHeightPx: Math.round(trackHeight),
        estimatedScrollRangePx: Math.round(range),
        estimatedViewportHeights: Math.round((range / vh) * 100) / 100
      };
    }

    const sectionGeometry = [...document.querySelectorAll('main section, body > section, section')]
      .filter(visible)
      .map((section) => {
        const rect = section.getBoundingClientRect();
        const blocks = [...section.children].filter(visible).map((child) => {
          const style = getComputedStyle(child);
          const box = child.getBoundingClientRect();
          if (style.position === 'absolute' || style.position === 'fixed') return null;
          return { top: box.top, bottom: box.bottom, height: box.height };
        }).filter(Boolean).sort((a, b) => a.top - b.top);
        let maxChildGapPx = 0;
        for (let i = 1; i < blocks.length; i++) {
          maxChildGapPx = Math.max(maxChildGapPx, blocks[i].top - blocks[i - 1].bottom);
        }
        const height = Math.round(rect.height);
        const maxGap = Math.max(0, Math.round(maxChildGapPx));
        return {
          selector: selectorFor(section),
          heightPx: height,
          heightViewportHeights: Math.round((height / viewportHeight) * 100) / 100,
          directContentBlocks: blocks.length,
          maxGapBetweenDirectBlocksPx: maxGap,
          needsCreativeReview: height >= viewportHeight * 1.5 && maxGap >= viewportHeight * 0.65
        };
      }).filter((entry) => entry.heightViewportHeights >= 1.5 || entry.maxGapBetweenDirectBlocksPx >= viewportHeight * 0.45);

    return {
      viewport: { width: innerWidth, height: innerHeight },
      documentHeightPx: document.documentElement.scrollHeight,
      sticky,
      unmarkedStickyCount: sticky.filter((item) => item.unmarkedContentSticky).length,
      sectionGeometry
    };
  }, viewport.height);

  const screenshotName = viewport.width + 'x' + viewport.height + '.png';
  await page.screenshot({ path: screenshotName, fullPage: false });
  await page.close();
  return { ...measured, pageErrors, screenshot: screenshotName };
}

async function main() {
  const siteDir = resolve(process.argv[2] || '.');
  const indexPath = join(siteDir, 'index.html');
  const outputDir = resolve(process.argv[3] || join(siteDir, 'creative-rhythm-audit'));
  const pageUrl = pathToFileURL(indexPath).href;
  mkdirSync(outputDir, { recursive: true });
  const browser = await chromium.launch();
  const results = [];
  try {
    for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
      const result = await auditViewport(browser, pageUrl, viewport);
      const screenshotPath = join(outputDir, viewport.width + 'x' + viewport.height + '.png');
      const fromPath = result.screenshot;
      // Capture directly into the requested audit directory.
      const page = await browser.newPage({ viewport, reducedMotion: 'no-preference' });
      await page.goto(pageUrl, { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(900);
      await page.screenshot({ path: screenshotPath, fullPage: false });
      await page.close();
      results.push({ ...result, screenshot: screenshotPath, temporaryScreenshot: fromPath });
    }
  } finally {
    await browser.close();
  }

  const report = {
    generatedAt: new Date().toISOString(),
    site: siteDir,
    note: 'Diagnostic only. Sticky discovery is based on computed CSS; whitespace findings require human review.',
    viewports: results
  };
  const reportPath = join(outputDir, 'creative-rhythm-audit.json');
  writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log('Creative rhythm audit: ' + reportPath);
  for (const viewport of results) {
    console.log(viewport.viewport.width + 'px: ' + viewport.documentHeightPx + 'px document; '
      + viewport.sticky.length + ' sticky stage(s); ' + viewport.unmarkedStickyCount
      + ' unmarked content sticky stage(s); ' + viewport.sectionGeometry.length + ' long/gap section(s) flagged for review.');
    for (const item of viewport.sticky) {
      console.log('  sticky ' + item.selector + ' — ' + (item.track ? item.track.estimatedScrollRangePx + 'px / ' + item.track.estimatedViewportHeights + 'vh' : 'track not resolved')
        + '; data-pin=' + item.hasPinMarker + '; exempt=' + item.exempt);
    }
    for (const error of viewport.pageErrors) console.error('  PAGE ERROR: ' + error);
  }
  if (results.some((viewport) => viewport.unmarkedStickyCount > 0 || viewport.pageErrors.length > 0)) {
    process.exitCode = 1;
  }
}

// Keep helpers importable for unit tests; run only as a CLI.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
