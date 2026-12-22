function updatePanelResizeLimits(panels) {
  const maximum = panels.clientWidth;
  if (!maximum) return;

  for (const panel of panels.children) {
    const handle = panel.querySelector('.panel-resize');
    const style = getComputedStyle(panel);
    const share = parseFloat(style.getPropertyValue('--note-share')) / 100;
    const cap = style.getPropertyValue('--note-width').trim();
    const capInPixels = parseFloat(cap) * (cap.endsWith('%') ? maximum / 100 : 1);
    const minimum = Math.round(Math.min(maximum * share, capInPixels));
    handle.hidden = minimum >= maximum;
    handle.setAttribute('aria-valuemin', minimum);
    handle.setAttribute('aria-valuemax', maximum);
    handle.setAttribute('aria-valuenow', panel.offsetWidth);
  }
}

function enablePanelResize(panel, panels) {
  const handle = panel.querySelector('.panel-resize');
  let drag;
  let edgeFrame;

  function setWidth(width) {
    const minimum = Number(handle.getAttribute('aria-valuemin'));
    const maximum = panels.clientWidth;
    const next = Math.round(Math.min(maximum, Math.max(minimum, width)));
    panel.style.setProperty('--note-resized-width', `${next}px`);
    handle.setAttribute('aria-valuenow', next);

    const excess = panel.getBoundingClientRect().right - panels.getBoundingClientRect().right;
    if (excess > 0) panels.scrollLeft += excess;
    return next < maximum;
  }

  function growAtEdge() {
    edgeFrame = undefined;
    if (!drag || !handle.hasPointerCapture(drag.pointer) || handle.hidden) return;
    if (setWidth(panel.getBoundingClientRect().width + 8)) edgeFrame = requestAnimationFrame(growAtEdge);
  }

  handle.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    drag = { pointer: event.pointerId, x: event.clientX };
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    handle.classList.add('is-dragging');
  });

  handle.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.pointer) return;
    const delta = event.clientX - drag.x;
    drag.x = event.clientX;
    const canGrow = setWidth(panel.getBoundingClientRect().width + delta);
    const nearEdge = event.clientX >= panels.getBoundingClientRect().right - 18;
    if (!canGrow || !nearEdge || delta < 0) {
      cancelAnimationFrame(edgeFrame);
      edgeFrame = undefined;
    } else if (delta > 0 && !edgeFrame) {
      edgeFrame = requestAnimationFrame(growAtEdge);
    }
  });

  handle.addEventListener('lostpointercapture', () => {
    cancelAnimationFrame(edgeFrame);
    edgeFrame = undefined;
    drag = undefined;
    handle.classList.remove('is-dragging');
  });

  handle.addEventListener('keydown', (event) => {
    const width = panel.getBoundingClientRect().width;
    const keys = { ArrowLeft: width - 32, ArrowRight: width + 32, Home: 0, End: panels.clientWidth };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    setWidth(keys[event.key]);
  });
}
