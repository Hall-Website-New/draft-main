import { MagazinePiece } from "@/data/hallData";

function printHtmlToPdf(title: string, bodyHtml: string) {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) return;

  doc.open();
  doc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #1F1B16;
      max-width: 720px;
      margin: 40px auto;
      padding: 0 24px;
      line-height: 1.7;
    }
    .meta {
      font-family: system-ui, sans-serif;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #9D6B0E;
      font-weight: 600;
    }
    h1 { font-size: 28px; margin: 8px 0 6px; }
    h2 { font-size: 22px; margin: 24px 0 6px; }
    .byline { font-size: 13px; color: #665D50; margin-bottom: 18px; }
    .content { white-space: pre-line; font-size: 15px; }
    .divider { border: 0; border-top: 1px solid #E5DCCB; margin: 28px 0; }
    img { max-width: 100%; max-height: 280px; object-fit: cover; border-radius: 8px; margin: 12px 0; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`);
  doc.close();

  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  }, 250);
}

export function downloadPieceAsPdf(piece: MagazinePiece) {
  printHtmlToPdf(
    piece.title,
    `
      <div class="meta">The Crescograph • ${piece.edition} • ${piece.type}</div>
      <h1>${piece.title}</h1>
      <div class="byline">By ${piece.author} (${piece.batch}) • ${piece.readTime}</div>
      <img src="${piece.coverImage}" alt="${piece.title}" />
      <div class="content">${piece.content}</div>
    `
  );
}

export function downloadVolumeAsPdf(
  volume: string,
  theme: string,
  year: string,
  pieces: MagazinePiece[]
) {
  const piecesHtml = pieces
    .map(
      (p) => `
      <div class="meta">${p.type} • ${p.readTime}</div>
      <h2>${p.title}</h2>
      <div class="byline">By ${p.author} (${p.batch})</div>
      <div class="content">${p.content}</div>
      <hr class="divider" />
    `
    )
    .join("");

  printHtmlToPdf(
    `${volume} - ${theme}`,
    `
      <div class="meta">The Crescograph • Hall Digital Magazine • ${year}</div>
      <h1>${volume}: ${theme}</h1>
      <hr class="divider" />
      ${piecesHtml || "<p>No pieces archived in this volume yet.</p>"}
    `
  );
}
