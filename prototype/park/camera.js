'use strict';

const cameraStorageKey = 'adventugardurinn-i-haska.walk-camera.v1';
const cameraInputs = [...document.querySelectorAll('.camera input[type="range"]')];
const tiltPresets = [...document.querySelectorAll('[data-tilt]')];
const view = {};

function readSavedView() {
  try {
    const data = JSON.parse(localStorage.getItem(cameraStorageKey));
    if (data && cameraInputs.every(input =>
      Number.isInteger(data[input.id]) && data[input.id] >= Number(input.min) && data[input.id] <= Number(input.max)
    )) return data;
  } catch {
    // Storage may be unavailable, or its contents may belong to an older build.
  }
  return null;
}

let savedView = readSavedView();
const viewTarget = {};

function updateView() {
  for (const input of cameraInputs) {
    view[input.id] = input.valueAsNumber;
    const unit = input.id === 'zoom' ? '%' : '°';
    input.labels[0].querySelector('output').value = input.value + unit;
    input.setAttribute('aria-valuetext', input.value + unit);
  }
  for (const button of tiltPresets) {
    button.setAttribute('aria-pressed', String(view.tilt === Number(button.dataset.tilt)));
  }
  const matchesSaved = savedView && cameraInputs.every(input => view[input.id] === savedView[input.id]);
  document.querySelector('#save-status').textContent = matchesSaved ? 'Vistað' : 'Óvistað';

  const radians = Math.PI / 180;
  viewTarget.cos = Math.cos(view.rotation * radians);
  viewTarget.sin = Math.sin(view.rotation * radians);
  viewTarget.pitch = Math.sin(view.tilt * radians);
  // Match the scale and sprite heights of the two original views at 38° and 67°.
  const blend = Math.min(1, Math.max(0, (view.tilt - 38) / (67 - 38)));
  viewTarget.scale = (1.42 - .37 * blend) * view.zoom / 100;
  viewTarget.elevation = 1 - .29 * blend;
}

function setTilt(degrees) {
  document.querySelector('#tilt').value = degrees;
  updateView();
}
for (const input of cameraInputs) {
  if (savedView) input.value = savedView[input.id];
  input.addEventListener('input', updateView);
}
for (const button of tiltPresets) {
  button.addEventListener('click', () => setTilt(button.dataset.tilt));
}
document.querySelector('#save-view').addEventListener('click', () => {
  try {
    localStorage.setItem(cameraStorageKey, JSON.stringify(view));
    savedView = {...view};
    updateView();
  } catch {
    document.querySelector('#save-status').textContent = 'Vistun tókst ekki í þessum vafra.';
  }
});
updateView();
