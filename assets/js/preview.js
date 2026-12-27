import { field, itemThumbnail, itemType, reportSection, technologyList } from './library.js';
import { badge, button, cleanText, dateLabel, durationLabel, fileFormat, icon, iconButton, image, link, node, safeUrl } from './ui.js';

export function mediaPreview(path, label, { poster = '' } = {}) {
  const url = safeUrl(path, 'asset');
  const format = fileFormat(url);
  const frame = node('div', 'media-preview');
  if (format === 'PDF' && navigator.pdfViewerEnabled !== false) {
    const pdf = node('iframe', 'pdf-preview');
    pdf.title = label;
    pdf.tabIndex = -1;
    pdf.src = url;
    pdf.loading = 'lazy';
    frame.append(pdf);
  } else if (format === 'Video') {
    const video = node('video', 'video-player');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', label);
    const cover = safeUrl(poster, 'asset');
    if (cover) video.poster = cover;
    video.src = url;
    video.append(link('Open video', url, 'text-link', '', { external: true }));
    video.addEventListener('error', () => {
      frame.append(node('p', 'preview-note', 'This video could not be played. Use Open file or Download to view the original.'));
    }, { once: true });
    frame.append(video);
  } else if (format === 'Image') {
    const picture = image(path, label, 'document-image', false, () => {
      frame.append(node('p', 'preview-note', 'This image could not be loaded. Use the file link to try opening it.'));
    });
    if (picture) frame.append(picture);
  } else {
    frame.classList.add('media-download');
    frame.append(icon('file-text'), node('p', 'preview-note', 'Download the file to view it on your device.'));
  }
  return frame;
}

function appendMetadata(body, item, page) {
  const metadata = node('dl', 'preview-metadata');
  const chapter = field(item, 'chapter');
  for (const [label, value] of [
    ['Report section', page.id === 'reports' ? reportSection(item).title : ''],
    ['Category', field(item, 'category')],
    ['Design type', field(item, 'designType')],
    ['Subject', field(item, 'subject')],
    ['Chapter', chapter],
    ['Academic year', field(item, 'academicYear')],
    ['Semester', field(item, 'semester')],
    ['Issuing organization', field(item, 'organization')],
    [page.id === 'certificates' ? 'Date issued' : 'Date', dateLabel(item.date)],
    ['File type', field(item, 'format')],
    ['Duration', durationLabel(item.duration)]
  ]) {
    if (!value) continue;
    const row = node('div');
    row.append(node('dt', '', label), node('dd', '', value));
    metadata.append(row);
  }
  if (metadata.childElementCount) body.append(metadata);

  const technologies = technologyList(item);
  if (technologies.length) {
    const tags = node('div', 'tags');
    for (const technology of technologies) tags.append(badge(technology));
    body.append(tags);
  }
}

export function createPreview(page, { designGallery = false } = {}) {
  const dialog = node('dialog', 'dialog preview-dialog');
  if (page.id === 'certificates') dialog.classList.add('certificate-preview');
  if (page.id === 'reports') dialog.classList.add('report-preview');
  if (designGallery) dialog.classList.add('project-preview');
  dialog.id = 'item-preview';
  const panel = node('div', 'preview-panel');
  const top = node('div', 'preview-top');
  const header = node('div');
  const category = node('p', 'eyebrow');
  const heading = node('h2');
  heading.id = 'preview-heading';
  dialog.setAttribute('aria-labelledby', heading.id);
  const close = iconButton('Close preview', 'x');
  close.autofocus = true;
  header.append(category, heading);
  top.append(header, close);
  const body = node('div', 'preview-body');
  panel.append(top, body);
  dialog.append(panel);
  document.body.append(dialog);
  let invoker;
  let previewVersion = 0;

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const version = ++previewVersion;
    for (const video of body.querySelectorAll('video')) video.pause();
    const animations = dialog.getAnimations().map((animation) => animation.finished);
    Promise.allSettled(animations).then(() => {
      if (!dialog.open && version === previewVersion) body.replaceChildren();
    });
    if (invoker?.isConnected) invoker.focus({ preventScroll: true });
    else document.getElementById('main-content').focus({ preventScroll: true });
    const url = new URL(location.href);
    if (url.searchParams.has('item')) {
      url.searchParams.delete('item');
      history.replaceState(history.state, '', url);
    }
  });

  function open(item, trigger) {
    previewVersion++;
    invoker = trigger;
    category.textContent = field(item, 'designType') || itemType(item) || page.label;
    heading.textContent = item.title;
    body.replaceChildren();

    const details = node('div', 'preview-details');

    const actions = node('div', 'actions');
    const videoUrl = safeUrl(item.video, 'asset');
    const documentUrl = safeUrl(item.document, 'asset') || videoUrl;
    const format = field(item, 'format');
    if (documentUrl) {
      if (['PDF', 'Image', 'Video'].includes(format)) {
        actions.append(link('Open file', documentUrl, 'button button-secondary', 'arrow-up-right', { external: true }));
      }
      actions.append(link('Download', documentUrl, 'button button-primary', 'download', { download: true }));
    }
    for (const [label, value, glyph] of [
      ['Documentation', item.documentation, 'book-open'],
      ['GitHub', item.github, 'git-branch'],
      ['Live demo', item.demo, 'arrow-up-right'],
      ['View credential', item.credential, 'external-link']
    ]) {
      const href = safeUrl(value) || (label === 'Documentation' ? safeUrl(value, 'asset') : '');
      if (href) actions.append(link(label, href, 'button button-secondary', glyph, { external: true }));
    }
    if (cleanText(item.description)) details.append(node('p', 'body-copy', item.description));
    appendMetadata(details, item, page);
    if (actions.childElementCount) details.append(actions);

    if (designGallery && field(item, 'designType')) {
      const artwork = node('div', 'project-artwork');
      const slides = Array.isArray(item.screenshots) && item.screenshots.length
        ? item.screenshots.filter((entry) => safeUrl(entry?.path, 'asset'))
        : [{ path: format === 'Image' ? item.document : itemThumbnail(item), alt: item.thumbnailAlt || item.title }];
      const stage = node('div', 'project-artwork-stage');
      const caption = node('p', 'artwork-caption');
      const thumbnails = node('div', 'artwork-thumbnails');
      thumbnails.setAttribute('role', 'group');
      thumbnails.setAttribute('aria-label', 'Artwork views');
      const controls = [];
      function showSlide(index) {
        const slide = slides[index];
        stage.replaceChildren(mediaPreview(slide.path, cleanText(slide.alt) || item.title));
        caption.textContent = slide.caption || item.designType + ' · Academic design study';
        controls.forEach((control, position) => control.setAttribute('aria-pressed', String(position === index)));
      }
      for (const [index, slide] of slides.entries()) {
        const control = button('', 'artwork-thumbnail');
        control.setAttribute('aria-label', 'View ' + (slide.caption || 'artwork ' + (index + 1)));
        const thumb = image(slide.path, '');
        if (thumb) control.append(thumb);
        control.addEventListener('click', () => showSlide(index));
        controls.push(control);
        thumbnails.append(control);
      }
      if (slides.length) showSlide(0);
      artwork.append(stage, caption);
      if (slides.length > 1) artwork.append(thumbnails);
      body.append(artwork, details);
    } else {
      if (videoUrl) body.append(mediaPreview(item.video, item.title, { poster: itemThumbnail(item) }));
      body.append(details);

      if (documentUrl && !videoUrl) body.append(mediaPreview(item.document, item.title + ' preview'));
      else if (!videoUrl) {
        const cover = image(itemThumbnail(item), cleanText(item.thumbnailAlt) || item.title + ' preview', 'document-image');
        if (cover) {
          const frame = node('div', 'media-preview');
          frame.append(cover);
          body.append(frame);
        }
      }

      if (Array.isArray(item.screenshots)) {
        const gallery = node('div', 'preview-gallery');
        for (const screenshot of item.screenshots) {
          const figure = image(screenshot?.path, cleanText(screenshot?.alt) || item.title + ' screenshot', 'document-image');
          if (figure) gallery.append(figure);
        }
        if (gallery.childElementCount) body.append(node('h3', '', 'Screenshots'), gallery);
      }
    }

    const url = new URL(location.href);
    url.searchParams.set('item', item.id);
    history.replaceState(history.state, '', url);

    if (!dialog.open) dialog.showModal();
    body.scrollTop = 0;
    close.focus();
  }

  return { open };
}
