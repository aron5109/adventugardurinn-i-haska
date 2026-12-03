'use strict';

const angleInput = document.querySelector('#camera-angle');
const angleOutput = document.querySelector('output[for="camera-angle"]');
const angleStatus = document.querySelector('#angle-status');
const mapRotationDegrees = 170;
const rotationRadians = mapRotationDegrees * Math.PI / 180;
const rotationCos = Math.cos(rotationRadians), rotationSin = Math.sin(rotationRadians);
document.querySelector('#map-rotation').textContent = mapRotationDegrees + '°';
// Saved tilts belong to the map orientation in which they were selected.
const angleStorageKey = 'adventugardurinn-i-haska.walk-camera.rotation-' + mapRotationDegrees;
const angleProjection = {};

function readCameraAngle() {
  try {
    const angle = JSON.parse(localStorage.getItem(angleStorageKey))?.tilt;
    if (Number.isInteger(angle) && angle >= Number(angleInput.min) && angle <= Number(angleInput.max)) return angle;
  } catch {
    // The game can also run with storage disabled.
  }
  return null;
}

let savedAngle = readCameraAngle();
function setCameraAngle(degrees) {
  angleInput.value = degrees;
  const angle = angleInput.valueAsNumber;
  angleOutput.value = angle + '°';
  angleInput.setAttribute('aria-valuetext', angleOutput.value);
  angleStatus.textContent = angle === savedAngle ? 'Vistað' : 'Óvistað';
  angleProjection.pitch = Math.sin(angle * Math.PI / 180);
  // Keep the original sprite proportions at the two reference angles, 38° and 67°.
  angleProjection.elevation = 1 - (angle - 38) * .01;
}
angleInput.addEventListener('input', () => setCameraAngle(angleInput.valueAsNumber));
angleInput.addEventListener('pointerup', () => document.querySelector('#scene').focus({preventScroll: true}));
document.querySelector('#save-angle').addEventListener('click', () => {
  const angle = angleInput.valueAsNumber;
  try {
    localStorage.setItem(angleStorageKey, JSON.stringify({tilt: angle}));
    savedAngle = angle;
    angleStatus.textContent = 'Vistað';
  } catch {
    angleStatus.textContent = 'Vistun tókst ekki í þessum vafra.';
  }
});
setCameraAngle(savedAngle ?? angleInput.defaultValue);
