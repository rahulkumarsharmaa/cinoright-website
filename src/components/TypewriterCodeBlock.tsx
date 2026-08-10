import { useState, useEffect } from 'react';

interface TypewriterCodeBlockProps {
  code: string;
  isLoaded: boolean;
  colorClass?: string;
  speed?: number; // ms per line
}

export default function TypewriterCodeBlock({
  code,
  isLoaded,
  colorClass = 'text-emerald-400',
  speed = 90,
}: TypewriterCodeBlockProps) {
  const lines = code.split('\n');
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!isLoaded) {
      setVisibleCount(0);
      return;
    }

    let isMounted = true;
    let timer: ReturnType<typeof setTimeout>;

    const runLoop = () => {
      setVisibleCount(0);
      let count = 0;

      const step = () => {
        if (!isMounted) return;
        count++;
        setVisibleCount(count);

        if (count < lines.length) {
          timer = setTimeout(step, speed);
        } else {
          // Finished typing all lines — pause 3.5 seconds, then restart loop!
          timer = setTimeout(() => {
            if (isMounted) runLoop();
          }, 3500);
        }
      };

      timer = setTimeout(step, 250);
    };

    runLoop();

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [isLoaded, code, speed, lines.length]);

  return (
    <div className="h-[250px] sm:h-[265px] overflow-hidden p-1 font-mono text-[11px] sm:text-[12px] leading-relaxed select-text">
      <pre className={`${colorClass} overflow-hidden`}>
        <code>
          {lines.map((line, lineIdx) => {
            const isVisible = lineIdx < visibleCount;
            const isCurrentLine = lineIdx === visibleCount - 1 && visibleCount < lines.length;

            return (
              <div
                key={lineIdx}
                className="h-[18px] sm:h-[20px] flex items-center leading-none overflow-hidden"
              >
                <span
                  className={`truncate transition-opacity duration-200 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {line || ' '}
                </span>
                {isCurrentLine && (
                  <span className="inline-block w-1.5 h-3.5 ml-1 bg-current animate-pulse shrink-0" />
                )}
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
