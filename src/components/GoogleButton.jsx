'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// Google draws its own button and gives us a signed "credential" token after login.
export default function GoogleButton({ onCredential }) {
  const [isReady, setIsReady] = useState(false);
  const buttonRef = useRef(null);
  const callbackRef = useRef(onCredential);

  useEffect(() => {
    callbackRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    if (!isReady) return;
    window.google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: (response) => callbackRef.current(response.credential),
    });
    window.google.accounts.id.renderButton(buttonRef.current, { theme: 'outline', size: 'large', width: 300 });
  }, [isReady]);

  if (!CLIENT_ID) return null;
  return (
    <div className="mt-6 border-t border-line pt-6">
      <Script src="https://accounts.google.com/gsi/client" onReady={() => setIsReady(true)} />
      <div ref={buttonRef} className="flex min-h-11 justify-center" />
    </div>
  );
}
