// Code block colours in the main site's palette (marvellouscode.works): ink on a muted
// sheet, ballpoint blue for keywords and numbers, logo red for strings, muted grey for
// comments and punctuation. Every colour meets WCAG AA (4.5:1) on its background.

function sketchbookTheme({ink, muted, pen, brand, background}) {
  return {
    plain: {color: ink, backgroundColor: background},
    styles: [
      {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: muted, fontStyle: 'italic'}},
      {types: ['punctuation', 'operator'], style: {color: muted}},
      {
        types: ['keyword', 'selector', 'atrule', 'important', 'builtin', 'attr-name', 'property', 'number', 'boolean', 'constant', 'symbol'],
        style: {color: pen},
      },
      {
        types: ['string', 'char', 'attr-value', 'regex', 'url', 'tag', 'inserted', 'deleted'],
        style: {color: brand},
      },
      {types: ['function', 'class-name', 'variable', 'namespace'], style: {color: ink}},
      {types: ['bold'], style: {fontWeight: 'bold'}},
      {types: ['italic'], style: {fontStyle: 'italic'}},
    ],
  };
}

export const lightCodeTheme = sketchbookTheme({
  ink: '#101214',
  muted: '#5e636d',
  pen: '#245fd4',
  brand: '#b02a2d',
  background: '#f4f5f6',
});

export const darkCodeTheme = sketchbookTheme({
  ink: '#f1f2f4',
  muted: '#a1a5ac',
  pen: '#73a3fc',
  brand: '#f2716a',
  background: '#1b1d20',
});
