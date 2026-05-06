var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-corporate.js
  function parse(element, { document }) {
    const video = element.querySelector("video[poster]");
    const posterUrl = video ? video.getAttribute("poster") : null;
    const fallbackImg = element.querySelector("img");
    const heading = element.querySelector("h1");
    const cmpTexts = element.querySelectorAll(".cmp-text");
    let description = null;
    cmpTexts.forEach((t) => {
      const p = t.querySelector("p");
      if (p && !t.querySelector("h1")) {
        description = p;
      }
    });
    const allLinks = Array.from(element.querySelectorAll("a[href]"));
    const seen = /* @__PURE__ */ new Set();
    const uniqueLinks = allLinks.filter((a) => {
      const href = a.getAttribute("href");
      if (seen.has(href) || href === "#" || href.startsWith("javascript:")) return false;
      seen.add(href);
      return true;
    });
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (heading) textFrag.appendChild(heading.cloneNode(true));
    if (description) textFrag.appendChild(description.cloneNode(true));
    uniqueLinks.forEach((link) => {
      const cleanLink = link.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    });
    const cells = [];
    const imgFrag = document.createDocumentFragment();
    imgFrag.appendChild(document.createComment(" field:image "));
    if (posterUrl) {
      const img = document.createElement("img");
      img.src = posterUrl;
      img.alt = "Hero background";
      imgFrag.appendChild(img);
    } else if (fallbackImg) {
      imgFrag.appendChild(fallbackImg.cloneNode(true));
    }
    cells.push([imgFrag]);
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-corporate", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/teaser-announcement.js
  function parse2(element, { document }) {
    const img = element.querySelector("img");
    const titleEl = element.querySelector(".cmp-teaser__title p");
    const descEl = element.querySelector(".cmp-teaser__description p");
    const ctaLink = element.querySelector("a[href]");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (titleEl) {
      const h2 = document.createElement("h2");
      h2.textContent = titleEl.textContent.trim();
      textFrag.appendChild(h2);
    }
    if (descEl) {
      const p = document.createElement("p");
      p.textContent = descEl.textContent.trim();
      textFrag.appendChild(p);
    }
    if (ctaLink) {
      const cleanLink = ctaLink.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    }
    const cells = [];
    if (img) {
      const imgFrag = document.createDocumentFragment();
      imgFrag.appendChild(document.createComment(" field:image "));
      imgFrag.appendChild(img.cloneNode(true));
      cells.push([imgFrag]);
    } else {
      cells.push([""]);
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "teaser-announcement", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-stories.js
  function parse3(element, { document }) {
    const img = element.querySelector("img");
    const tags = Array.from(element.querySelectorAll('[class*="tag"] li, [class*="tag"] span'));
    const titleEl = element.querySelector(".cmp-teaser__title p");
    const ctaLink = element.querySelector("a[href]");
    const imgFrag = document.createDocumentFragment();
    imgFrag.appendChild(document.createComment(" field:image "));
    if (img) {
      imgFrag.appendChild(img.cloneNode(true));
    }
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (tags.length > 0) {
      const tagP = document.createElement("p");
      tagP.textContent = tags.map((t) => t.textContent.trim()).filter(Boolean).join(", ");
      textFrag.appendChild(tagP);
    }
    if (titleEl) {
      const h3 = document.createElement("h3");
      h3.textContent = titleEl.textContent.trim();
      textFrag.appendChild(h3);
    }
    if (ctaLink) {
      const cleanLink = ctaLink.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    }
    const cells = [[imgFrag, textFrag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-stories", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/teaser-highlight.js
  function parse4(element, { document }) {
    const img = element.querySelector("img");
    const titleEl = element.querySelector(".cmp-teaser__title p");
    const descEl = element.querySelector(".cmp-teaser__description p");
    const ctaLink = element.querySelector("a[href]");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (titleEl) {
      const h2 = document.createElement("h2");
      h2.textContent = titleEl.textContent.trim();
      textFrag.appendChild(h2);
    }
    if (descEl) {
      const p = document.createElement("p");
      p.textContent = descEl.textContent.trim();
      textFrag.appendChild(p);
    }
    if (ctaLink) {
      const cleanLink = ctaLink.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    }
    const cells = [];
    if (img) {
      const imgFrag = document.createDocumentFragment();
      imgFrag.appendChild(document.createComment(" field:image "));
      imgFrag.appendChild(img.cloneNode(true));
      cells.push([imgFrag]);
    } else {
      cells.push([""]);
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "teaser-highlight", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/teaser-feature.js
  function parse5(element, { document }) {
    const parentCard = element.closest(".cmp-card-small") || element.parentElement;
    const img = parentCard ? parentCard.querySelector("img") : element.querySelector("img");
    const titleEl = element.querySelector('[class*="teaser-content--title"] p, [class*="title"] p');
    const descEl = element.querySelector('[class*="teaser-content--description"] p, [class*="description"] p');
    const ctaLink = element.querySelector("a[href]");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (titleEl) {
      const h2 = document.createElement("h2");
      h2.textContent = titleEl.textContent.trim();
      textFrag.appendChild(h2);
    }
    if (descEl) {
      const p = document.createElement("p");
      p.textContent = descEl.textContent.trim();
      textFrag.appendChild(p);
    }
    if (ctaLink) {
      const cleanLink = ctaLink.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    }
    const cells = [];
    if (img) {
      const imgFrag = document.createDocumentFragment();
      imgFrag.appendChild(document.createComment(" field:image "));
      imgFrag.appendChild(img.cloneNode(true));
      cells.push([imgFrag]);
    } else {
      cells.push([""]);
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "teaser-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/teaser-banner.js
  function parse6(element, { document }) {
    const img = element.querySelector("img");
    const titleEl = element.querySelector(".cmp-teaser__title p");
    const descEl = element.querySelector(".cmp-teaser__description p");
    const ctaLink = element.querySelector("a[href]");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (titleEl) {
      const h2 = document.createElement("h2");
      h2.textContent = titleEl.textContent.trim();
      textFrag.appendChild(h2);
    }
    if (descEl) {
      const p = document.createElement("p");
      p.textContent = descEl.textContent.trim();
      textFrag.appendChild(p);
    }
    if (ctaLink) {
      const cleanLink = ctaLink.cloneNode(true);
      cleanLink.querySelectorAll(".material-symbols-rounded, .notranslate").forEach((s) => s.remove());
      cleanLink.textContent = cleanLink.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(cleanLink);
      textFrag.appendChild(p);
    }
    const cells = [];
    if (img) {
      const imgFrag = document.createDocumentFragment();
      imgFrag.appendChild(document.createComment(" field:image "));
      imgFrag.appendChild(img.cloneNode(true));
      cells.push([imgFrag]);
    } else {
      cells.push([""]);
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "teaser-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/astellas-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk",
        "#dark-background",
        "#eventSpinner",
        ".event-circle.event_Spinner",
        ".modal_bg",
        ".gdsmodal",
        '[id^="destination_publishing_iframe"]',
        ".confirmation_modal"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".secondary-menu-nav"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".error"
      ]);
      const iconSpans = element.querySelectorAll(".material-symbols-rounded");
      iconSpans.forEach((span) => span.remove());
      const imgTitles = element.querySelectorAll(".cmp-image__title");
      imgTitles.forEach((span) => span.remove());
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        "header.experience-fragment",
        "footer.experience-fragment",
        "iframe",
        "link",
        "noscript"
      ]);
    }
  }

  // tools/importer/transformers/astellas-sections.js
  var H2 = { after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const document = element.ownerDocument || element.getRootNode();
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const reversed = [...sections].reverse();
      reversed.forEach((section) => {
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selectors) {
          try {
            sectionEl = element.querySelector(sel);
          } catch (e) {
          }
          if (sectionEl) break;
        }
        if (!sectionEl) return;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metaBlock);
        }
        const isFirst = section.id === sections[0].id;
        if (!isFirst) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      });
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-corporate": parse,
    "teaser-announcement": parse2,
    "cards-stories": parse3,
    "teaser-highlight": parse4,
    "teaser-feature": parse5,
    "teaser-banner": parse6
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Astellas global homepage with hero, featured content, and corporate messaging",
    urls: [
      "https://www.astellas.com/en"
    ],
    blocks: [
      {
        name: "hero-corporate",
        instances: [".section-container.cmp-full-width-section.top-padding-l:has(h1)"]
      },
      {
        name: "teaser-announcement",
        instances: ["#card-fe7e6c4047"]
      },
      {
        name: "cards-stories",
        instances: ["#card-d2b9b1c774", "#card-1b2a340527", "#card-b6d7db8818"]
      },
      {
        name: "teaser-highlight",
        instances: ["#card-b94f57dafe"]
      },
      {
        name: "teaser-feature",
        instances: [".cmp-teaser-content-block"]
      },
      {
        name: "teaser-banner",
        instances: ["#card-411bc01da6"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: ".section-container.cmp-full-width-section.top-padding-l:has(h1)",
        style: null,
        blocks: ["hero-corporate"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Announcement",
        selector: ".section-container.cmp-bgcolor--primary-mid",
        style: null,
        blocks: ["teaser-announcement"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Our Stories",
        selector: "#container-04d258644f",
        style: null,
        blocks: ["cards-stories"],
        defaultContent: ["#container-04d258644f h2"]
      },
      {
        id: "section-4",
        name: "About Astellas",
        selector: ".section-container.bottom-padding-l.top-padding-l:has(#card-b94f57dafe)",
        style: "crimson-red",
        blocks: ["teaser-highlight"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Focus Areas",
        selector: "#container-a5b84ee052",
        style: null,
        blocks: ["teaser-feature"],
        defaultContent: []
      },
      {
        id: "section-6",
        name: "Careers",
        selector: ".section-container.bottom-padding-l.top-padding-l:has(#card-411bc01da6)",
        style: null,
        blocks: ["teaser-banner"],
        defaultContent: []
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
              section: blockDef.section || null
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
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
