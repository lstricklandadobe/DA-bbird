/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroCorporateParser from './parsers/hero-corporate.js';
import teaserAnnouncementParser from './parsers/teaser-announcement.js';
import cardsStoriesParser from './parsers/cards-stories.js';
import teaserHighlightParser from './parsers/teaser-highlight.js';
import teaserFeatureParser from './parsers/teaser-feature.js';
import teaserBannerParser from './parsers/teaser-banner.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/astellas-cleanup.js';
import sectionsTransformer from './transformers/astellas-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-corporate': heroCorporateParser,
  'teaser-announcement': teaserAnnouncementParser,
  'cards-stories': cardsStoriesParser,
  'teaser-highlight': teaserHighlightParser,
  'teaser-feature': teaserFeatureParser,
  'teaser-banner': teaserBannerParser,
};

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Astellas global homepage with hero, featured content, and corporate messaging',
  urls: [
    'https://www.astellas.com/en',
  ],
  blocks: [
    {
      name: 'hero-corporate',
      instances: ['.section-container.cmp-full-width-section.top-padding-l:has(h1)'],
    },
    {
      name: 'teaser-announcement',
      instances: ['#card-fe7e6c4047'],
    },
    {
      name: 'cards-stories',
      instances: ['#card-d2b9b1c774', '#card-1b2a340527', '#card-b6d7db8818'],
    },
    {
      name: 'teaser-highlight',
      instances: ['#card-b94f57dafe'],
    },
    {
      name: 'teaser-feature',
      instances: ['.cmp-teaser-content-block'],
    },
    {
      name: 'teaser-banner',
      instances: ['#card-411bc01da6'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero',
      selector: '.section-container.cmp-full-width-section.top-padding-l:has(h1)',
      style: null,
      blocks: ['hero-corporate'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Featured Announcement',
      selector: '.section-container.cmp-bgcolor--primary-mid',
      style: null,
      blocks: ['teaser-announcement'],
      defaultContent: [],
    },
    {
      id: 'section-3',
      name: 'Our Stories',
      selector: '#container-04d258644f',
      style: null,
      blocks: ['cards-stories'],
      defaultContent: ['#container-04d258644f h2'],
    },
    {
      id: 'section-4',
      name: 'About Astellas',
      selector: '.section-container.bottom-padding-l.top-padding-l:has(#card-b94f57dafe)',
      style: 'crimson-red',
      blocks: ['teaser-highlight'],
      defaultContent: [],
    },
    {
      id: 'section-5',
      name: 'Focus Areas',
      selector: '#container-a5b84ee052',
      style: null,
      blocks: ['teaser-feature'],
      defaultContent: [],
    },
    {
      id: 'section-6',
      name: 'Careers',
      selector: '.section-container.bottom-padding-l.top-padding-l:has(#card-411bc01da6)',
      style: null,
      blocks: ['teaser-banner'],
      defaultContent: [],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      try {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null,
          });
        });
      } catch (e) {
        console.warn(`Selector failed for block "${blockDef.name}": ${selector}`, e);
      }
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. Execute afterTransform transformers (final cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
