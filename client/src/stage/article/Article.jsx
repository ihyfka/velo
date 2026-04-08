import { Fragment, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base_url } from "../../config/extUrl";
import { ShimmerFeed } from "@/load/Loading";
import pfp from "@/assets/images/default-avatar.jpg";
import tbimg from "@/assets/images/default-thumbnail.png";
import { MobileAd } from "../components/AdSpace";
import { useNavigate } from "react-router-dom";
import article from "./article-styles.module.css";

async function getArticleFeed() {
  const res = await fetch(`${base_url}/server/api/feed`, {
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("get article feed failed");
  }
  const data = await res.json();
  return data;
}

export const Article = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["feed"],
    queryFn: getArticleFeed,
    staleTime: 1000 * 60 * 5,
  });
  if (isLoading) return <ShimmerFeed />;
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
          Unable to load feed.
        </span>
      </div>
    );

  return (
    <>
      {data.length !== 0 ? (
        data?.map((result, index) => (
          <Fragment key={result?.id}>
            <div className={article["article-preview-card"]}>
              <div className={article.author}>
                <div>
                  <img
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = pfp;
                    }}
                    src={result?.author?.avatar_url || pfp}
                    alt="cover"
                  />
                  <span>{result?.author?.full_name}</span>
                </div>
                <div>
                  <svg
                    height="17px"
                    viewBox="0 -960 960 960"
                    width="17px"
                    fill="#000"
                  >
                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                  </svg>
                </div>
              </div>

              <div>
                <div
                  className={article.content}
                  onClick={() => {
                    navigate(`/article/${result?.slug}`);
                  }}
                >
                  <div className={article["article-preview-text"]}>
                    <span>{result?.title}</span>
                  </div>
                  <div className={article.subtext}>{result?.subtitle}</div>
                </div>

                <div className={article["img-holder"]}>
                  <img
                    loading="lazy"
                    className={article.img}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = tbimg;
                    }}
                    src={
                      `https://wsrv.nl/?url=${result?.thumbnail_url}&w=400&output=webp` ||
                      tbimg
                    }
                    alt={"thumbnail"}
                  />
                </div>
              </div>

              <div className={article["date-published"]}>
                <div>
                  <svg
                    style={{ marginRight: "7px" }}
                    fill="green"
                    width="17"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.643,13.072,17.414,2.3a1.027,1.027,0,0,1,1.452,0L20.7,4.134a1.027,1.027,0,0,1,0,1.452L9.928,16.357,5,18ZM21,20H3a1,1,0,0,0,0,2H21a1,1,0,0,0,0-2Z" />
                  </svg>
                  {new Date(result?.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <div className={article.popularity}>
                  <div>
                    <svg
                      width="17"
                      height="24"
                      viewBox="0 0 24 24"
                      stroke="#f00"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="#f00"
                    >
                      <path d="M12,21 L10.55,19.7051771 C5.4,15.1242507 2,12.1029973 2,8.39509537 C2,5.37384196 4.42,3 7.5,3 C9.24,3 10.91,3.79455041 12,5.05013624 C13.09,3.79455041 14.76,3 16.5,3 C19.58,3 22,5.37384196 22,8.39509537 C22,12.1029973 18.6,15.1242507 13.45,19.7149864 L12,21 Z" />
                    </svg>
                    <span>2.2k</span>
                  </div>

                  <div>
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <g strokeWidth="1" fill="none" fillRule="evenodd">
                        <rect x="0" y="0" width="20" height="20"></rect>
                        <path
                          d="M10,4 L14,4 C17.3137085,4 20,6.6862915 20,10 L20,14 C20,17.3137085 17.3137085,20 14,20 L4,20 L4,20 L4,10 C4,6.6862915 6.6862915,4 10,4 Z"
                          stroke="#000"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeDasharray="0,0"
                        ></path>
                        <line
                          x1="9"
                          y1="14"
                          x2="12"
                          y2="14"
                          stroke="#000"
                          strokeWidth="1"
                          strokeLinecap="round"
                          strokeDasharray="0,0"
                        ></line>
                        <line
                          x1="9"
                          y1="10"
                          x2="15"
                          y2="10"
                          stroke="#000"
                          strokeWidth="1"
                          strokeLinecap="round"
                          strokeDasharray="0,0"
                        ></line>
                      </g>
                    </svg>
                    <span>20</span>
                  </div>
                </div>
              </div>
            </div>
            {(index + 1) % 2 === 0 && <MobileAd />}
          </Fragment>
        ))
      ) : (
        <div>
          <span>No articles found.</span>
        </div>
      )}
    </>
  );
};
