import editor from "./writer-styles.module.css";
import { Load } from "@/load/Loading";
import { base_url } from "@/config/baseUrl";
import { useState, useEffect, useMemo, useRef } from "react";
import SimpleMdeEditor from "react-simplemde-editor";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "easymde/dist/easymde.min.css";
import { Nav } from "../components/Nav";

export const CreateArticle = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 960);
  const [preview, setPreview] = useState(false);
  const [article, setArticle] = useState(() => {
    const savedDraft = localStorage.getItem("velo_draft");
    if (savedDraft) {
      try {
        return JSON.parse(savedDraft);
      } catch (e) {
        console.error("Failed to parse draft", e);
      }
    }
    return {
      thumbnail: "",
      title: "",
      subtitle: "",
      content: "",
    };
  });
  const [status, setStatus] = useState({
    state: "idle",
    message: "",
  }); /* idle, loading, error */
  const [saveStatus, setSaveStatus] = useState("idle");

  useEffect(() => {
    if (
      !article.title &&
      !article.content &&
      !localStorage.getItem("velo_draft")
    )
      return;
    setSaveStatus("saving");

    const saveToStorage = setTimeout(() => {
      localStorage.setItem("velo_draft", JSON.stringify(article));
      setSaveStatus("saved");
    }, 1000);
    return () => clearTimeout(saveToStorage);
  }, [article]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const editorOptions = useMemo(
    () => ({
      spellChecker: false,
      autofocus: true,
      placeholder: "Write your story here...",
      status: false,
      toolbar: [
        "bold",
        "italic",
        "heading",
        "|",
        "quote",
        "unordered-list",
        "ordered-list",
        "|",
        "link",
        "image",
        "|",
        "side-by-side",
        "fullscreen",
      ],
      minHeight: "400px",
    }),
    [],
  );
  const editorRef = useRef(null);
  const previewRef = useRef(null);
  const handleEditorScroll = () => {
    const editorPg = editorRef.current;
    const previewPg = previewRef.current;
    if (!editorPg || !previewPg) return;
    const percentage =
      editorPg.scrollTop / (editorPg.scrollHeight - editorPg.clientHeight);
    previewPg.scrollTop =
      percentage * (previewPg.scrollHeight - previewPg.clientHeight);
  };

  const setEdit = () => setPreview((prev) => !prev);
  const publish = async () => {
    const payload = {
      thumbnail: article.thumbnail,
      title: article.title,
      subtitle: article.subtitle,
      content: article.content,
    };

    if (article.thumbnail) {
      try {
        const url = new URL(article.thumbnail);
        if (!["http:", "https:"].includes(url.protocol)) {
          return setStatus({
            state: "error",
            message: "Invalid thumbnail protocol (must be Http/Https).",
          });
        }
      } catch (e) {
        return setStatus({ state: "error", message: "Invalid thumbnail url." });
      }
    }
    if (article.title.trim().length < 5) {
      return setStatus({ state: "error", message: "Title is too short." });
    }
    if (article.content.trim().length < 50) {
      return setStatus({
        state: "error",
        message: "Content must be at least 50 characters.",
      });
    }

    try {
      const res = await fetch(`${base_url}/server/drafts/:draftId/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw error;
      }

      localStorage.removeItem("velo_draft");
      setSaveStatus("idle");

      setStatus({ status: "success", message: "Pushed successfully!" });
      return setTimeout(() => {
        // e.g., router.push(`/articles/${data.data[0].slug}`);
        console.log("navigate to feed.");
        setStatus({ state: "idle", message: "" });
      }, 2000);
    } catch (error) {
      setStatus({ state: "error", message: error.message });
    }
  };

  return (
    <>
      {isLoading ? (
        <Load />
      ) : (
        <div className={editor["editor-container"]}>
          {/* THE STATUS UI BANNER */}
          {status.state !== "idle" && (
            <div className={`status-banner status-${status.state}`}>
              {status.state === "loading" && (
                <span className="spinner">⏳</span>
              )}
              {status.message}
            </div>
          )}

          <Nav
            hamburger={{ display: "none" }}
            showUtil={false}
            showPubOption={true}
            edit={setEdit}
            publish={publish}
            selectPanel={preview}
          />

          <div className={editor["thumb-status"]}>
            <div className={editor["thumbnail-url-holder"]}>
              <input
                type="text"
                value={article.thumbnail}
                onChange={(e) =>
                  setArticle({ ...article, thumbnail: e.target.value })
                }
                placeholder="Paste thumbnail URL"
              />
            </div>

            <div className={editor["save-status"]}>
              {saveStatus === "saving" && <span>Draft saving...</span>}
              {saveStatus === "saved" && <span>Draft saved</span>}
            </div>
          </div>

          <div className={editor[`split-view`]}>
            {(!isMobile || !preview) && (
              <section className={editor["input-panel"]}>
                <input
                  className={editor["special-title"]}
                  placeholder="Title"
                  value={article.title}
                  onChange={(e) =>
                    setArticle({ ...article, title: e.target.value })
                  }
                />
                <textarea
                  className={editor["special-subtitle"]}
                  placeholder="Subtitle..."
                  rows="1"
                  value={article.subtitle}
                  onChange={(e) =>
                    setArticle({ ...article, subtitle: e.target.value })
                  }
                />

                <SimpleMdeEditor
                  ref={editorRef}
                  onScroll={handleEditorScroll}
                  value={article.content}
                  onChange={(val) => setArticle({ ...article, content: val })}
                  options={editorOptions}
                />
              </section>
            )}
            {(!isMobile || preview) && (
              <section className={editor["preview-panel"]}>
                <div className={editor["preview-content"]}>
                  <h1 className={editor["preview-title"]}>
                    {article.title || "Title"}
                  </h1>
                  <h2 className={editor["preview-subtitle"]}>
                    {article.subtitle || "Subtitle"}
                  </h2>

                  <div className={editor["markdown-render"]} ref={previewRef}>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ node, inline, className, children, ...props }) {
                          const hasLanguage = /language-(\w+)/.exec(
                            className || "",
                          );
                          if (!inline && !hasLanguage) {
                            return (
                              <p className="normal-text-override">{children}</p>
                            );
                          }
                          return (
                            <code className={className} {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {article.content || "..."}
                    </ReactMarkdown>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </>
  );
};
