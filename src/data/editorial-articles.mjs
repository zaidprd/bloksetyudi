export const approvedEditorialSlugs = [
  'checklist-penawaran-panel-blokset',
];

export const suspendedEditorialSlugs = [
  'blokset-mf-vs-mw-mcc',
  'form-3b-vs-4b-panel-blokset',
  'icw-panel-icu-pemutus',
  'checklist-fat-panel-blokset',
  'sld-ga-wiring-diagram-panel',
  'verifikasi-desain-rutin-iec-61439',
  'selektivitas-cascading-pemutus-panel',
  'harmonisa-kapasitor-bank-panel',
  'akses-depan-belakang-panel-blokset',
];

export const editorialArticleSlugs = [...approvedEditorialSlugs, ...suspendedEditorialSlugs];

export const editorialRelatedSlugs = {
  'checklist-penawaran-panel-blokset': ['sld-ga-wiring-diagram-panel', 'checklist-fat-panel-blokset'],
  'blokset-mf-vs-mw-mcc': ['akses-depan-belakang-panel-blokset', 'checklist-fat-panel-blokset'],
  'form-3b-vs-4b-panel-blokset': ['verifikasi-desain-rutin-iec-61439', 'akses-depan-belakang-panel-blokset'],
  'icw-panel-icu-pemutus': ['selektivitas-cascading-pemutus-panel', 'verifikasi-desain-rutin-iec-61439'],
  'checklist-fat-panel-blokset': ['verifikasi-desain-rutin-iec-61439', 'checklist-penawaran-panel-blokset'],
  'sld-ga-wiring-diagram-panel': ['checklist-penawaran-panel-blokset', 'akses-depan-belakang-panel-blokset'],
  'verifikasi-desain-rutin-iec-61439': ['form-3b-vs-4b-panel-blokset', 'checklist-fat-panel-blokset'],
  'selektivitas-cascading-pemutus-panel': ['icw-panel-icu-pemutus', 'sld-ga-wiring-diagram-panel'],
  'harmonisa-kapasitor-bank-panel': ['sld-ga-wiring-diagram-panel', 'icw-panel-icu-pemutus'],
  'akses-depan-belakang-panel-blokset': ['sld-ga-wiring-diagram-panel', 'form-3b-vs-4b-panel-blokset'],
};
