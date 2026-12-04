// © 2026 Aron Þór Guðmundsson — leikþarfir á virkum leiktíma.
const NIGHT_NEEDS = (() => {
  const clamp = n => Math.max(0, Math.min(100, n));
  const initial = () => ({hunger: 20, thirst: 25, stress: 10});
  const food = {gully: 'sykurpúðar', raven: 'pylsa'};
  const drink = {gully: 'heitt kakó', raven: 'kaffi'};
  function tick(model, dt, {moving=false, trouble=0, byFire=false}={}) {
    if (!Number.isFinite(dt) || dt <= 0) return;
    model.hunger=clamp(model.hunger+dt*(moving?.34:.19));
    model.thirst=clamp(model.thirst+dt*(moving?.56:.28));
    model.stress=clamp(model.stress+dt*(trouble>0?Math.min(2,trouble)*.58:byFire?-1.7:moving?-.12:-.32));
  }
  function satisfy(model, kind, character) {
    if (kind==='drink') {
      if(model.thirst<8)return null;
      model.thirst=clamp(model.thirst-48);model.stress=clamp(model.stress-8);return drink[character];
    }
    if (kind==='marshmallows' && character==='gully') {
      if(model.hunger<8)return null;
      model.hunger=clamp(model.hunger-26);model.stress=clamp(model.stress-6);return food.gully;
    }
    if (kind==='hotdog') {
      model.hunger=clamp(model.hunger-46);return food.raven;
    }
    return null;
  }
  return {initial, tick, satisfy, drink};
})();
