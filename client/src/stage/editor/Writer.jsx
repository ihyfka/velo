import editor from "./writer-styles.module.css";
import { useState, useEffect, useMemo, useRef } from "react";
import SimpleMdeEditor from "react-simplemde-editor";
import ReactMarkdown from "react-markdown";
import "easymde/dist/easymde.min.css";
import { Nav } from "../components/Nav";

export const CreateArticle = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 960);
  const [preview, setPreview] = useState(false);
  const [article, setArticle] = useState({
    title: "",
    subtitle: "",
    content: "",
  });
  const setEdit = () => {
    setPreview((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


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
  const styles = {
    display: "none"
  }
  return (
    <>
      <div className={editor["editor-container"]}>
        <Nav
          styles={styles}
          showUtil={false}
          showPubOption={true}
          edit={setEdit}
          selectPanel={preview}
        />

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
    </>
  );
};
{/* <span>
  Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum, numquam? Quasi vel voluptates suscipit tempora libero quo itaque optio molestiae, eaque in culpa fuga aspernatur maxime a nam aliquid blanditiis modi distinctio magnam. Atque perferendis illum ab placeat veritatis exercitationem eum illo assumenda sed, quam perspiciatis iste nam fugit animi?
</span> */}
