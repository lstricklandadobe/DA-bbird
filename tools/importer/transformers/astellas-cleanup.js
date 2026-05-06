/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Astellas site cleanup.
 * Selectors from captured DOM of https://www.astellas.com/en
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove cookie consent, modals, overlays, spinners
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '#dark-background',
      '#eventSpinner',
      '.event-circle.event_Spinner',
      '.modal_bg',
      '.gdsmodal',
      '[id^="destination_publishing_iframe"]',
      '.confirmation_modal',
    ]);

    // Remove language chooser sidebar
    WebImporter.DOMUtils.remove(element, [
      '.secondary-menu-nav',
    ]);

    // Remove error message fallback in stories section
    WebImporter.DOMUtils.remove(element, [
      '.error',
    ]);

    // Remove Material Icon spans (arrow_right_alt, close, menu, etc.)
    const iconSpans = element.querySelectorAll('.material-symbols-rounded');
    iconSpans.forEach((span) => span.remove());

    // Remove image title/caption spans that leak into text (e.g. "XLMTM Story thumbnail")
    const imgTitles = element.querySelectorAll('.cmp-image__title');
    imgTitles.forEach((span) => span.remove());
  }

  if (hookName === H.after) {
    // Remove non-authorable content: header, footer, nav chrome
    WebImporter.DOMUtils.remove(element, [
      'header.experience-fragment',
      'footer.experience-fragment',
      'iframe',
      'link',
      'noscript',
    ]);
  }
}
