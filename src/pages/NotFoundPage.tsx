import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <main className="not-found-container" role="main">
      <div className="not-found-inner">
        <span className="not-found-code">[ 404 ]</span>
        <h1 className="not-found-title">PAGE NOT FOUND.</h1>
        <p className="not-found-desc">
          The requested route does not exist. Let's head back to the portfolio home.
        </p>
        <button 
          type="button" 
          className="back-home-btn"
          onClick={() => onNavigate('/')}
        >
          <ArrowLeft size={16} />
          <span>RETURN TO HOMEPAGE</span>
        </button>
      </div>

      <style>{`
        .not-found-container {
          min-height: calc(100vh - var(--nav-height) - 200px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          text-align: center;
        }
        .not-found-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          max-width: 500px;
        }
        .not-found-code {
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--color-accent);
        }
        .not-found-title {
          font-size: 44px;
          font-weight: 900;
          letter-spacing: -2px;
          color: #000000;
        }
        .not-found-desc {
          font-size: 16px;
          color: #555555;
          line-height: 1.5;
        }
        .back-home-btn {
          margin-top: 16px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #000000;
          color: #ffffff;
          padding: 12px 24px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.05em;
          transition: background-color 0.2s ease;
        }
        .back-home-btn:hover {
          background-color: var(--color-accent);
        }
      `}</style>
    </main>
  );
};
