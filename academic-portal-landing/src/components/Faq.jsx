import React, { useState } from 'react';

const items = [
  ['Who is it for?', 'Students and teachers who need academic information in one place.'],
  ['Do I need to install anything?', 'No. It runs in the web browser.'],
  ['What is it built with?', 'The portal uses Next.js. This landing page uses Astro and React.'],
];

export default function Faq() {
  const [open, setOpen] = useState(null);
  return items.map(([question, answer], i) => (
    <div key={question}>
      <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}
        style={{ font: 'inherit', width: '100%', textAlign: 'left', padding: 12, marginTop: 8, cursor: 'pointer' }}>
        {question}
      </button>
      {open === i && <p>{answer}</p>}
    </div>
  ));
}
