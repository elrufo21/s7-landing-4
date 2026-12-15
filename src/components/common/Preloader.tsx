import { useEffect, useState } from 'react';

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 250);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div id="preloader">
      <div className="tranzi-loader-inner">
        <div className="tranzi-loader">
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
          <span className="tranzi-loader-item" />
        </div>
      </div>
    </div>
  );
}
