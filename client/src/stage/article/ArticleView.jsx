import writeup from "./writeup-styles.module.css";
import pfp from "@/assets/images/default-avatar.jpg";
import ReactMarkdown from "react-markdown";
import { ShimmerArticle } from "@/load/Loading";
import remarkGfm from "remark-gfm";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base_url } from "@/config/baseUrl.js";

const getReadTime = (text) => {
  if (!text) return 0;
  const words = text.trim().split(/\s+/).length;
  return Math.ceil(words / 200);
};

export const ArticleView = () => {
  const { slug } = useParams();
  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", slug],
    queryFn: async () => {
      const res = await fetch(`${base_url}/server/article/${slug}`, {
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Something went wrong");
      }
      const data = await res.json();
      return data;
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <ShimmerArticle />;
  if (error)
    return (
      <div
        onClick={() => getArticleFeed}
        style={{
          color: "#c00",
          textAlign: "center",
          padding: "10px",
          margin: "auto 0",
        }}
      >
        <span style={{ color: "#c00", margin: "10px 0" }}>
          Unable to fetch Article.
        </span>
      </div>
    );

  const readTime = getReadTime(article?.content || "");

  return (
    <>
      <div className={writeup.container}>
        <div>
          <div className={writeup.title}>
            <span>{article?.title}</span>
          </div>
          <div className={writeup.subheader}>
            <span>{article?.subtitle}</span>
          </div>

          <div className={writeup.details}>
            <img
              className={writeup["author-avatar"]}
              src={pfp}
              alt="author_img"
            />

            <div className={writeup["meta-text"]}>
              <span className={writeup["author-name"]}>
                {article?.author?.full_name || "Writer"}
              </span>

              <span className={writeup["bullet hide-on-mobile"]}></span>

              <div className={writeup["meta-subtext"]}>
                <span className={writeup.pubDate}>
                  {new Date(article?.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className={writeup.bullet}>&bull;</span>
                <span>{readTime} min read</span>
              </div>
            </div>
          </div>

          <div className={writeup["actual-text"]}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ node, className, ...props }) => (
                  <div className={writeup.image}>
                    <img
                      className={writeup.dispImg}
                      {...props}
                      alt={props.alt || "image"}
                    />
                    {props.alt && (
                      <span className={writeup["img-caption"]}>
                        {props.alt}
                      </span>
                    )}
                  </div>
                ),
                p: (paragraph) => {
                  const { node } = paragraph;
                  if (node.children[0].tagName === "img") {
                    return <div>{paragraph.children}</div>;
                  }
                  return <p>{paragraph.children}</p>;
                },
              }}
            >
              {article?.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
};
