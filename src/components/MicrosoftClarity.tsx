'use client';
import Script from 'next/script';

export default function MicrosoftClarity() {
  // 優先讀環境變數，冇就用你而家呢個 ID，唔會因為唔記得加 Secrets 而冇數
  const projectId = process.env.NEXT_PUBLIC_CLARITY_ID || 'zkegk6oey8';

  if (!projectId || process.env.NODE_ENV !== 'production') return null;

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${projectId}");`,
      }}
    />
  );
}
