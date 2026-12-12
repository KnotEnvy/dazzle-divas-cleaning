'use client';

import { useEffect } from 'react';

// Leave the network free for the hero photo and Inter before loading the
// two variable display faces. The server renders all copy immediately.
export default function DisplayType() {
  useEffect(() => {
    document.documentElement.classList.add('display-ready');
  }, []);

  return null;
}
