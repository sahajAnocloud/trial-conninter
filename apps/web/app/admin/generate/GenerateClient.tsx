"use client";

import { useState, useRef, useEffect } from "react";

type GenerateStatus = "idle" | "generating" | "done" | "error";

interface GeneratedPost {
  title: string;
  content: string;
  imageUrl: string;
  slug: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  body?: unknown;
  mainImageAssetId?: string;
  tags?: string[];
  readTime?: string;
}

export default function GenerateClient() {
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState<GenerateStatus>("idle");
  const [streamedContent, setStreamedContent] = useState("");
  const [post, setPost] = useState<GeneratedPost | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [, setAuthors] = useState<{ _id: string; name: string }[]>([]);
  const [, setCategories] = useState<{ _id: string; title: string }[]>([]);
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [publishStatus, setPublishStatus] = useState<"idle" | "publishing" | "published" | "error">("idle");
  const contentRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (contentRef.current && status === "generating") {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [streamedContent, status]);

  const handleGenerate = async () => {
    if (!topic.trim() || status === "generating") return;

    setStatus("generating");
    setStreamedContent("");
    setPost(null);
    setError("");
    setPublishStatus("idle");

    try {
      const res = await fetch("/api/agent/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim() }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const contentType = res.headers.get("content-type") || "";

      // Handle streaming response
      if (contentType.includes("text/") || res.body) {
        const reader = res.body?.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            accumulated += chunk;
            setStreamedContent(accumulated);
          }
        }

        // Try to parse final JSON if the API returns structured data
        try {
          console.log("Parsing accumulated content:", accumulated.slice(0, 100) + "...");
          const parsed = JSON.parse(accumulated);

          if (parsed.success && parsed.draft) {
            const { draft, authors: fetchedAuthors, categories: fetchedCategories } = parsed;

            setPost({
              title: draft.title,
              content: typeof draft.body === 'string' ? draft.body : JSON.stringify(draft.body, null, 2),
              imageUrl: draft.mainImageUrl,
              slug: draft.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
              excerpt: draft.excerpt,
              seoTitle: draft.seoTitle,
              seoDescription: draft.seoDescription,
              body: draft.body,
              mainImageAssetId: draft.mainImageAssetId,
              tags: draft.tags,
              readTime: draft.readTime
            });

            setStreamedContent(typeof draft.body === 'string' ? draft.body : JSON.stringify(draft.body, (key, value) => {
              if (key === 'children' && Array.isArray(value)) return value.map(c => c.text).join(' ');
              return value;
            }, 2));

            setAuthors(fetchedAuthors || []);
            setCategories(fetchedCategories || []);

            // Auto-select first if available
            if (fetchedAuthors?.length > 0) setSelectedAuthor(fetchedAuthors[0]._id);
            if (fetchedCategories?.length > 0) setSelectedCategory(fetchedCategories[0]._id);

          } else {
            // 1. Extract the actual post data (handle { post: { ... } } or { success: true, post: { ... } })
            let postData = parsed.post || (parsed.title || parsed.body ? parsed : null);

            // 2. Handle root ➝ post ➝ ID structure (keyed by ID)
            if (postData && !postData.title && !postData.body) {
              const keys = Object.keys(postData).filter(k => !k.startsWith('_'));
              if (keys.length === 1 && typeof postData[keys[0]] === 'object') {
                console.log("Detected keyed structure, extracting from key:", keys[0]);
                postData = postData[keys[0]];
              }
            }

            if (postData && (postData.title || postData.body || postData.content)) {
              const title = postData.title || topic;
              const slug = postData.slug?.current || postData.slug || (title)
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "");

              const content = typeof postData.body === 'string' ? postData.body :
                (postData.body ? JSON.stringify(postData.body, null, 2) : (postData.content || accumulated));

              const imageUrl =
                postData.mainImage?.asset?.url ||
                postData.imageUrl ||
                `https://pollinations.ai/p/${encodeURIComponent(title)}?width=1200&height=630&seed=${Date.now()}`;

              setPost({
                title,
                content,
                imageUrl,
                slug,
                excerpt: postData.excerpt || content.slice(0, 160).replace(/[#*]/g, ""),
              });
              setStreamedContent(content);
              if (parsed.success) setPublishStatus("published");
            } else {
              console.log("No recognizable post structure found, falling back to markdown parsing");
              buildPostFromMarkdown(accumulated);
            }
          }
        } catch (e) {
          console.log("JSON parse failed, treating as markdown", e);
          buildPostFromMarkdown(accumulated);
        }
      } else {
        const data = await res.json();
        console.log("Received JSON response:", data);

        if (data.success && data.draft) {
          const { draft, authors: fetchedAuthors, categories: fetchedCategories } = data;

          setPost({
            title: draft.title,
            content: typeof draft.body === 'string' ? draft.body : JSON.stringify(draft.body, null, 2),
            imageUrl: draft.mainImageUrl,
            slug: draft.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
            excerpt: draft.excerpt,
            seoTitle: draft.seoTitle,
            seoDescription: draft.seoDescription,
            body: draft.body,
            mainImageAssetId: draft.mainImageAssetId,
            tags: draft.tags,
            readTime: draft.readTime
          });

          setStreamedContent(typeof draft.body === 'string' ? draft.body : JSON.stringify(draft.body, (key, value) => {
            if (key === 'children' && Array.isArray(value)) return value.map(c => c.text).join(' ');
            return value;
          }, 2));

          setAuthors(fetchedAuthors || []);
          setCategories(fetchedCategories || []);

          // Auto-select first if available
          if (fetchedAuthors?.length > 0) setSelectedAuthor(fetchedAuthors[0]._id);
          if (fetchedCategories?.length > 0) setSelectedCategory(fetchedCategories[0]._id);

        } else {
          let postData = data.post || (data.title || data.body ? data : null);

          // Handle root ➝ post ➝ ID structure
          if (postData && !postData.title && !postData.body) {
            const keys = Object.keys(postData).filter(k => !k.startsWith('_'));
            if (keys.length === 1 && typeof postData[keys[0]] === 'object') {
              postData = postData[keys[0]];
            }
          }

          if (postData) {
            const title = postData.title || topic;
            const slug = postData.slug?.current || postData.slug || (title)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");

            const content = typeof postData.body === 'string' ? postData.body :
              (postData.body ? JSON.stringify(postData.body, null, 2) : (postData.content || ""));

            const imageUrl =
              postData.mainImage?.asset?.url ||
              postData.imageUrl ||
              `https://pollinations.ai/p/${encodeURIComponent(title)}?width=1200&height=630&seed=${Date.now()}`;

            setPost({
              title,
              content,
              imageUrl,
              slug,
              excerpt: postData.excerpt || content.slice(0, 160).replace(/[#*]/g, ""),
            });
            setStreamedContent(content);
            if (data.success) setPublishStatus("published");
          }
        }
      }

      setStatus("done");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  };

  const buildPostFromMarkdown = (raw: string) => {
    const lines = raw.split("\n");
    const titleLine = lines.find((l) => l.startsWith("# "));
    const title = titleLine ? titleLine.replace(/^# /, "") : topic;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const imageUrl = `https://pollinations.ai/p/${encodeURIComponent(title)}?width=1200&height=630&seed=${Date.now()}`;
    const content = titleLine ? raw.replace(titleLine, "").trim() : raw;
    const excerpt = content.replace(/[#*`]/g, "").slice(0, 160).trim();
    setPost({ title, content, imageUrl, slug, excerpt });
  };

  const handleCopy = () => {
    const text = post ? `# ${post.title}\n\n${post.content}` : streamedContent;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePublish = async () => {
    if (!post) return;
    setPublishStatus("publishing");
    try {
      const res = await fetch("/api/blog/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...post,
          authorId: selectedAuthor,
          categoryId: selectedCategory
        }),
      });
      if (!res.ok) throw new Error("Publish failed");
      setPublishStatus("published");
    } catch {
      setPublishStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setStreamedContent("");
    setPost(null);
    setError("");
    setPublishStatus("idle");
    setTopic("");
  };

  const wordCount = streamedContent
    ? (typeof streamedContent === 'string' ? streamedContent : JSON.stringify(streamedContent)).replace(/[#*`]/g, "").split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="gen-root">
      {/* ── Header ── */}
      <header className="gen-header">
        <div className="gen-logo">
          <span className="gen-logo-dot" />
          <span className="gen-logo-text">Conninter</span>
          <span className="gen-logo-badge">AI Studio</span>
        </div>
        <nav className="gen-nav">
          <a href="/admin" className="gen-nav-link">← Admin</a>
          <a href="/blog" className="gen-nav-link" target="_blank" rel="noreferrer">Blog ↗</a>
        </nav>
      </header>

      <main className="gen-main">
        {/* ── Hero ── */}
        <section className="gen-hero">
          <p className="gen-eyebrow">Blog AI Agent</p>
          <h1 className="gen-headline">
            One topic.<br />
            Full post.
          </h1>
          <p className="gen-subline">
            Generates article + SEO metadata + cover image — powered by Llama 3.3 & Pollinations.
          </p>
        </section>

        {/* ── Input ── */}
        <section className="gen-input-section">
          <div className="gen-input-wrap">
            <div className="gen-input-label">Topic</div>
            <textarea
              ref={textareaRef}
              className="gen-textarea"
              placeholder="e.g. How telemedicine is transforming rural healthcare in India"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={2}
              disabled={status === "generating"}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleGenerate();
              }}
            />
            <div className="gen-input-footer">
              <span className="gen-hint">⌘ + Enter to generate</span>
              <span className="gen-char-count">{topic.length} chars</span>
            </div>
          </div>

          <button
            className={`gen-btn-primary ${status === "generating" ? "gen-btn-loading" : ""}`}
            onClick={handleGenerate}
            disabled={!topic.trim() || status === "generating"}
          >
            {status === "generating" ? (
              <>
                <span className="gen-spinner" />
                Generating…
              </>
            ) : (
              <>
                <span className="gen-btn-icon">✦</span>
                Generate Post
              </>
            )}
          </button>
        </section>

        {/* ── Output ── */}
        {(status === "generating" || status === "done" || status === "error") && (
          <section className="gen-output">
            {/* Stats bar */}
            {(status === "generating" || status === "done") && (
              <div className="gen-stats-bar">
                <div className="gen-stat">
                  <span className="gen-stat-label">Status</span>
                  <span className={`gen-stat-value gen-stat-${status}`}>
                    {status === "generating" ? "● Processing" : "✓ Complete"}
                  </span>
                </div>
                <div className="gen-stat">
                  <span className="gen-stat-label">Words</span>
                  <span className="gen-stat-value">{wordCount.toLocaleString()}</span>
                </div>
                <div className="gen-stat">
                  <span className="gen-stat-label">Characters</span>
                  <span className="gen-stat-value">{streamedContent.length.toLocaleString()}</span>
                </div>
                {status === "done" && post && (
                  <div className="gen-stat">
                    <span className="gen-stat-label">Slug</span>
                    <span className="gen-stat-value gen-stat-slug">/{post.slug}</span>
                  </div>
                )}
              </div>
            )}

            {/* Two-column layout when done */}
            <div className={`gen-columns ${status === "done" && post ? "gen-columns-split" : ""}`}>
              {/* Content pane */}
              <div className="gen-pane gen-pane-content">
                <div className="gen-pane-header">
                  <span className="gen-pane-title">
                    {post?.title || "Generating…"}
                  </span>
                  {status === "done" && (
                    <button className="gen-btn-ghost" onClick={handleCopy}>
                      {copied ? "✓ Copied" : "Copy Content"}
                    </button>
                  )}
                </div>
                <div className="gen-content-scroll" ref={contentRef}>
                  <pre className="gen-content-pre">{streamedContent || "Waiting for response…"}</pre>
                </div>
              </div>

              {/* Side pane — image + actions */}
              {status === "done" && post && (
                <div className="gen-pane gen-pane-side">
                  {/* Cover image */}
                  <div className="gen-pane-header">
                    <span className="gen-pane-title">Cover Image</span>
                    <a
                      className="gen-btn-ghost"
                      href={post.imageUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open ↗
                    </a>
                  </div>
                  <div className="gen-img-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="gen-cover-img"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          `https://pollinations.ai/p/${encodeURIComponent(post.title)}?width=1200&height=630`;
                      }}
                    />
                    <div className="gen-img-loading">Generating image…</div>
                  </div>

                  {/* Excerpt */}
                  <div className="gen-excerpt-block">
                    <div className="gen-excerpt-label">SEO Excerpt</div>
                    <p className="gen-excerpt-text">{post.excerpt}</p>
                  </div>

                  {/* Actions */}
                  <div className="gen-actions">
                    <button
                      className={`gen-btn-publish ${publishStatus === "published" ? "gen-btn-published" : ""} ${publishStatus === "publishing" ? "gen-btn-loading" : ""}`}
                      onClick={handlePublish}
                      disabled={publishStatus === "publishing" || publishStatus === "published"}
                    >
                      {publishStatus === "publishing" && <span className="gen-spinner" />}
                      {publishStatus === "published" ? "✓ Posted to Sanity" : publishStatus === "error" ? "✗ Publish Failed — Retry" : "Publish to Sanity CMS"}
                    </button>
                    <button className="gen-btn-secondary" onClick={handleReset}>
                      New Post
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Error state */}
            {status === "error" && (
              <div className="gen-error">
                <span className="gen-error-icon">✗</span>
                <div>
                  <strong>Generation failed</strong>
                  <p>{error}</p>
                </div>
                <button className="gen-btn-ghost" onClick={handleReset}>Reset</button>
              </div>
            )}
          </section>
        )}
      </main>

      <style>{`
        /* ── Reset & Root ── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .gen-root {
          min-height: 100vh;
          background: #0a0c10;
          color: #e8eaf0;
          font-family: 'DM Sans', 'Helvetica Neue', sans-serif;
          --blue: #3b82f6;
          --blue-dim: #1d4ed8;
          --green: #22c55e;
          --red: #ef4444;
          --surface: #111318;
          --surface-2: #191c24;
          --border: rgba(255,255,255,0.07);
          --text-muted: #6b7280;
          --text-dim: #9ca3af;
        }

        /* ── Header ── */
        .gen-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 2rem;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          background: rgba(10,12,16,0.85);
          backdrop-filter: blur(12px);
          z-index: 10;
        }

        .gen-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .gen-logo-dot {
          width: 8px; height: 8px;
          background: var(--blue);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--blue);
        }

        .gen-logo-text {
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: -0.02em;
          color: #fff;
        }

        .gen-logo-badge {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: rgba(59,130,246,0.15);
          color: var(--blue);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(59,130,246,0.3);
        }

        .gen-nav { display: flex; gap: 1.5rem; }

        .gen-nav-link {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.15s;
        }
        .gen-nav-link:hover { color: #fff; }

        /* ── Main ── */
        .gen-main {
          max-width: 1100px;
          margin: 0 auto;
          padding: 3rem 2rem 6rem;
        }

        /* ── Hero ── */
        .gen-hero { margin-bottom: 3rem; }

        .gen-eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 0.75rem;
        }

        .gen-headline {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 1.05;
          color: #fff;
          margin-bottom: 1rem;
        }

        .gen-subline {
          font-size: 1rem;
          color: var(--text-dim);
          max-width: 480px;
          line-height: 1.6;
        }

        /* ── Input Section ── */
        .gen-input-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .gen-input-wrap {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.25rem;
          transition: border-color 0.2s;
        }
        .gen-input-wrap:focus-within {
          border-color: rgba(59,130,246,0.4);
        }

        .gen-input-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .gen-textarea {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #fff;
          font-size: 1.05rem;
          font-family: inherit;
          line-height: 1.6;
          resize: none;
        }
        .gen-textarea::placeholder { color: #374151; }
        .gen-textarea:disabled { opacity: 0.5; cursor: not-allowed; }

        .gen-input-footer {
          display: flex;
          justify-content: space-between;
          margin-top: 0.75rem;
        }

        .gen-hint, .gen-char-count {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* ── Buttons ── */
        .gen-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: var(--blue);
          color: #fff;
          font-size: 0.95rem;
          font-weight: 700;
          font-family: inherit;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s, opacity 0.15s, transform 0.1s;
          align-self: flex-start;
        }
        .gen-btn-primary:hover:not(:disabled) { background: #2563eb; transform: translateY(-1px); }
        .gen-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .gen-btn-icon { font-size: 1rem; }

        .gen-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.9rem;
          background: transparent;
          color: var(--text-dim);
          font-size: 0.78rem;
          font-weight: 600;
          font-family: inherit;
          border: 1px solid var(--border);
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.15s, border-color 0.15s;
        }
        .gen-btn-ghost:hover { color: #fff; border-color: rgba(255,255,255,0.2); }

        .gen-btn-publish {
          width: 100%;
          padding: 0.85rem;
          background: rgba(34,197,94,0.12);
          color: var(--green);
          font-size: 0.9rem;
          font-weight: 700;
          font-family: inherit;
          border: 1px solid rgba(34,197,94,0.3);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .gen-btn-publish:hover:not(:disabled) {
          background: rgba(34,197,94,0.2);
        }
        .gen-btn-publish:disabled { opacity: 0.6; cursor: not-allowed; }
        .gen-btn-published {
          background: rgba(34,197,94,0.2);
          border-color: var(--green);
        }

        .gen-btn-secondary {
          width: 100%;
          padding: 0.75rem;
          background: transparent;
          color: var(--text-dim);
          font-size: 0.85rem;
          font-weight: 600;
          font-family: inherit;
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s;
        }
        .gen-btn-secondary:hover { color: #fff; border-color: rgba(255,255,255,0.2); }

        /* ── Spinner ── */
        .gen-spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Stats Bar ── */
        .gen-stats-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0;
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        .gen-stat {
          flex: 1;
          min-width: 120px;
          padding: 0.85rem 1.25rem;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .gen-stat:last-child { border-right: none; }

        .gen-stat-label {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }

        .gen-stat-value {
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
          font-variant-numeric: tabular-nums;
        }
        .gen-stat-generating { color: var(--blue); }
        .gen-stat-done { color: var(--green); }
        .gen-stat-slug { 
          color: var(--text-dim); 
          font-family: 'Fira Code', 'Courier New', monospace;
          font-size: 0.78rem;
        }

        /* ── Columns ── */
        .gen-columns { display: grid; gap: 1.25rem; }
        .gen-columns-split {
          grid-template-columns: 1fr 340px;
        }

        /* ── Pane ── */
        .gen-pane {
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .gen-pane-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          border-bottom: 1px solid var(--border);
          background: var(--surface-2);
          flex-shrink: 0;
        }

        .gen-pane-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 70%;
        }

        .gen-content-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem;
          max-height: 560px;
          scrollbar-width: thin;
          scrollbar-color: var(--border) transparent;
        }

        .gen-content-pre {
          font-family: 'Fira Code', 'JetBrains Mono', 'Courier New', monospace;
          font-size: 0.82rem;
          line-height: 1.75;
          color: #c9d1d9;
          white-space: pre-wrap;
          word-break: break-word;
        }

        /* ── Side Pane ── */
        .gen-pane-side {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .gen-img-wrap {
          position: relative;
          aspect-ratio: 16/9;
          background: var(--surface-2);
          overflow: hidden;
          flex-shrink: 0;
        }

        .gen-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          position: relative;
          z-index: 1;
        }

        .gen-img-loading {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: var(--text-muted);
          z-index: 0;
        }

        .gen-excerpt-block {
          padding: 1rem 1.25rem;
          border-top: 1px solid var(--border);
          flex: 1;
        }

        .gen-excerpt-label {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .gen-excerpt-text {
          font-size: 0.8rem;
          line-height: 1.6;
          color: var(--text-dim);
        }

        .gen-actions {
          padding: 1rem 1.25rem;
          border-top: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        /* ── Error ── */
        .gen-error {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 10px;
          color: var(--red);
        }

        .gen-error-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 0.1rem;
        }

        .gen-error strong { display: block; margin-bottom: 0.25rem; font-size: 0.9rem; }
        .gen-error p { font-size: 0.82rem; color: #fca5a5; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .gen-main { padding: 2.5rem 1.5rem 5rem; }
        }

        @media (max-width: 768px) {
          .gen-header { padding: 1rem 1.25rem; }

          .gen-nav { gap: 1rem; }
          .gen-nav-link { font-size: 0.78rem; }

          .gen-logo-badge { display: none; }

          .gen-main { padding: 2rem 1.25rem 4rem; }

          .gen-hero { margin-bottom: 2rem; }
          .gen-headline { font-size: clamp(1.8rem, 6vw, 2.8rem); }
          .gen-subline { font-size: 0.9rem; }

          .gen-input-section { margin-bottom: 2rem; }

          .gen-btn-primary {
            width: 100%;
            justify-content: center;
            padding: 0.85rem 1.5rem;
          }

          .gen-stats-bar { flex-direction: column; }
          .gen-stat { border-right: none; border-bottom: 1px solid var(--border); }
          .gen-stat:last-child { border-bottom: none; }

          .gen-columns-split { grid-template-columns: 1fr; }
          .gen-pane-side { order: -1; }

          .gen-content-scroll { max-height: 360px; }
        }

        @media (max-width: 480px) {
          .gen-header { padding: 0.85rem 1rem; }
          .gen-logo-text { font-size: 0.9rem; }

          .gen-main { padding: 1.5rem 1rem 3rem; }

          .gen-eyebrow { font-size: 0.65rem; }
          .gen-headline { font-size: clamp(1.6rem, 8vw, 2.2rem); }
          .gen-subline { font-size: 0.85rem; }

          .gen-input-wrap { padding: 1rem; }
          .gen-textarea { font-size: 0.95rem; }

          .gen-pane-header { padding: 0.7rem 1rem; }
          .gen-pane-title { font-size: 0.78rem; }

          .gen-content-scroll { max-height: 280px; padding: 1rem; }
          .gen-content-pre { font-size: 0.75rem; }

          .gen-stat { padding: 0.65rem 1rem; }
          .gen-stat-label { font-size: 0.6rem; }
          .gen-stat-value { font-size: 0.82rem; }

          .gen-actions { padding: 0.85rem 1rem; }
          .gen-excerpt-block { padding: 0.85rem 1rem; }
        }
      `}</style>
    </div>
  );
}
