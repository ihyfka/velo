import writeup from "./writeup-styles.module.css";
import pfp from "@/assets/images/default-avatar.jpg";
import ReactMarkdown from "react-markdown";
import { ShimmerArticle } from "@/load/Loading";
import remarkGfm from "remark-gfm"; 
import { supabaseClient } from "@/config/supabase.js";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";


export const ArticleView = () => {
  const { slug } = useParams();
  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", slug],
    queryFn: async () => {
      const { data: article, error } = await supabaseClient
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      return article;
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

  return (
    <>
      <div className={writeup.container}>
        <div className={writeup.title}>
          <span>{article?.title}</span>
        </div>
        <div className={writeup.subheader}>
          <span>{article?.subtitle}</span>
        </div>

        <div className={writeup.details}>
          <div className={writeup.author}>
            <img src={pfp} alt="author_img" />
          </div>
          <span className={writeup["author-name"]}>Obin</span>&bull;
          <span className={writeup.pubDate}>
            {new Date(article?.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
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
              }
            }}
          >
            {article?.content}
          </ReactMarkdown>
        </div>
      </div>
    </>
  );
};
