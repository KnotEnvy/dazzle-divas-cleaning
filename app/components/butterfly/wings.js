// Vector geometry of the mascot, ported from the Dazzle Divas checklist app
// (v3 ButterflyEmptyState). The viewBox is 160x148 and the body axis is x=80.
// Keep both wings mirrored around that axis: the flap hinges on it.
export const VIEWBOX = '0 0 160 148';
export const INK = '#0f2b47';

const left = {
  upper: 'M76,58 C62,22 22,-6 6,18 C-6,38 16,70 76,76 Z',
  upperInner: 'M74,60 C62,32 32,10 20,26 C12,38 28,64 74,72 Z',
  sheen: 'M72,62 C62,38 36,18 24,30 C18,38 32,58 72,68 Z',
  lower: 'M76,76 C56,80 18,92 22,114 C26,130 58,122 76,92 Z',
  lowerInner: 'M74,80 C58,84 30,94 32,108 C34,118 54,114 74,90 Z',
};

const right = {
  upper: 'M84,58 C98,22 138,-6 154,18 C166,38 144,70 84,76 Z',
  upperInner: 'M86,60 C98,32 128,10 140,26 C148,38 132,64 86,72 Z',
  sheen: 'M88,62 C98,38 124,18 136,30 C142,38 128,58 88,68 Z',
  lower: 'M84,76 C104,80 142,92 138,114 C134,130 102,122 84,92 Z',
  lowerInner: 'M86,80 C102,84 130,94 128,108 C126,118 106,114 86,90 Z',
};

export const WINGS = { left, right };
