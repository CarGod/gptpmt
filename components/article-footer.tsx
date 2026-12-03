export function ArticleFooter() {
  return (
    <aside className="af-root" aria-label="作者与推荐链接">
      <div className="af-grid">
        <a
          className="af-card"
          href="https://x.com/luffyliux"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="af-head">
            <span className="af-title">关注我的 X（Twitter）</span>
            <span className="af-handle">@luffyliux ↗</span>
          </div>
          <p className="af-desc">交流 AI、提示词与独立开发实践</p>
        </a>

        <a
          className="af-card"
          href="https://layq.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="af-head">
            <span className="af-title">顺便推荐 LayQ</span>
            <span className="af-handle">layq.dev ↗</span>
          </div>
          <p className="af-desc">
            我们做的 AI 高审美前端组件与设计指南，让 AI 写出来的页面告别默认丑风
          </p>
        </a>
      </div>

      <style jsx>{`
        .af-root {
          margin-top: 2.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(148, 163, 184, 0.25);
        }

        .af-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.875rem;
        }

        @media (max-width: 640px) {
          .af-grid {
            grid-template-columns: 1fr;
          }
        }

        .af-card {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
          padding: 1rem 1.125rem;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.28);
          background: rgba(148, 163, 184, 0.05);
          text-decoration: none;
          transition: border-color 0.18s ease, background-color 0.18s ease,
            transform 0.18s ease;
        }

        .af-card:hover {
          border-color: rgba(100, 116, 139, 0.55);
          background: rgba(148, 163, 184, 0.1);
          transform: translateY(-1px);
        }

        .af-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .af-title {
          font-size: 0.9375rem;
          font-weight: 600;
          color: inherit;
          letter-spacing: -0.01em;
        }

        .af-handle {
          font-size: 0.8125rem;
          font-weight: 500;
          opacity: 0.65;
          white-space: nowrap;
        }

        .af-desc {
          margin: 0;
          font-size: 0.84375rem;
          line-height: 1.55;
          opacity: 0.78;
        }
      `}</style>
    </aside>
  );
}
