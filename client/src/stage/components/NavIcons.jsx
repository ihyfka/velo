import dash from "../dash-styles.module.css";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const NavUtil = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleClose = () => {
    setIsExpanded(false);
    setSearchTerm("");
  };

  const navigate = useNavigate();

  return (
    <>
      <div 
        className={`${dash["search-container"]} ${isExpanded ? dash.active : ""}`}
      >
        <div className={dash["entry-div"]}>
          <div className={dash.search} onClick={() => setIsExpanded(true)}>
            <SearchIcon />
          </div>
          <input
            className={dash["search-input"]}
            placeholder="Search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsExpanded(true)}
          />

          {isExpanded && (
            <div
              className={`${dash["close-btn"]} ${dash.search}`}
              onClick={handleClose}
            >
              <svg
                width="25"
                height="25"
                viewBox="0 0 25 25"
                fill="none"
                stroke="#535558"
                strokeWidth="2"
              >
                <line x1="6" y1="6" x2="19" y2="19"></line>
                <line x1="6" y1="19" x2="19" y2="6"></line>
              </svg>
            </div>
          )}
        </div>
        {/* results */}
        {isExpanded && (
          <div className={dash["search-modal"]}>
            {searchTerm ? (
              <div className={dash["modal-content"]}>
                <p className={dash["search-term-display"]}>
                  Searching for: <strong>"{searchTerm}"</strong>
                </p>
                <ul className={dash["results-list"]}>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>
                  <li>Result 1</li>
                  <li>Result 2</li>

                </ul>
              </div>
            ) : (
              <div className={dash["empty-state"]}>
                <p>Try searching with relevant keywords...</p>
              </div>
            )}
          </div>
        )}

        {isExpanded && (
          <div className={dash.backdrop} onClick={handleClose}></div>
        )}
      </div>

      <div
        onClick={async () => navigate("/editor/create-new-article")}
        title="write"
        className={dash["start-writing"]}
      >
        <WriteIcon />
      </div>
    </>
  );
};


const PubUtil = ({ edit, publish, selectPanel }) => {
  return (
    <>
      <div className={dash["pub-util"]}>
        {selectPanel && (
          <button onClick={edit}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H9M15 5H17C18.1046 5 19 5.89543 19 7V9"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14.902 20.3343L12.7153 20.7716L13.1526 18.585C13.1914 18.3914 13.2865 18.2136 13.4261 18.074L17.5 14L19.5 12L21.4869 13.9869L19.4869 15.9869L15.413 20.0608C15.2734 20.2004 15.0956 20.2956 14.902 20.3343Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Edit</span>
          </button>
        )}

        {!selectPanel && (
          <button onClick={edit}>
            <svg
              width="20"
              height="20"
              viewBox="-2.4 -2.4 28.80 28.80"
              mirror-in-rtl="true"
              fill="#fff"
              stroke="#fff"
              strokeWidth="0.00024"
            >
              <g strokeWidth="0"></g>
              <g strokeLinecap="round" strokeLinejoin="round"></g>
              <g>
                <circle fill="#fff" cx="6" cy="12" r="1"></circle>
                <path
                  fill="#fff"
                  d="M8.708 5.717l-1.954 1.96c-.25.243-.61.37-.958.307C5.5 7.93 4.64 7.327 4.458 7.21c-.46-.29-.6-.91-.3-1.383.29-.46.91-.602 1.38-.3l.32.2 1.43-1.435c.39-.39 1.03-.39 1.42 0 .39.392.39 1.034 0 1.425z"
                ></path>
                <path
                  fill="#fff"
                  d="M20 7c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1z"
                ></path>
                <circle fill="#fff" cx="6" cy="18" r="1"></circle>
                <path
                  fill="#fff"
                  d="M20 13c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1zM20 19c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1z"
                ></path>
                <path
                  fill="#fff"
                  d="M22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 21.5c0 .276-.224.5-.5.5h-19c-.276 0-.5-.224-.5-.5v-19c0-.276.224-.5.5-.5h19c.276 0 .5.224.5.5v19z"
                ></path>
              </g>
            </svg>
            <span>Preview</span>
          </button>
        )}

        <div
          onClick={edit}
          title={selectPanel ? "Edit" : "Preview"}
          style={{ margin: "0" }}
        >
          {selectPanel ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H9M15 5H17C18.1046 5 19 5.89543 19 7V9"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14.902 20.3343L12.7153 20.7716L13.1526 18.585C13.1914 18.3914 13.2865 18.2136 13.4261 18.074L17.5 14L19.5 12L21.4869 13.9869L19.4869 15.9869L15.413 20.0608C15.2734 20.2004 15.0956 20.2956 14.902 20.3343Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="-2.4 -2.4 28.80 28.80"
              mirror-in-rtl="true"
              fill="#fff"
              stroke="#fff"
              strokeWidth="0.00024"
            >
              <g strokeWidth="0"></g>
              <g strokeLinecap="round" strokeLinejoin="round"></g>
              <g>
                <circle fill="#fff" cx="6" cy="12" r="1"></circle>
                <path
                  fill="#fff"
                  d="M8.708 5.717l-1.954 1.96c-.25.243-.61.37-.958.307C5.5 7.93 4.64 7.327 4.458 7.21c-.46-.29-.6-.91-.3-1.383.29-.46.91-.602 1.38-.3l.32.2 1.43-1.435c.39-.39 1.03-.39 1.42 0 .39.392.39 1.034 0 1.425z"
                ></path>
                <path
                  fill="#fff"
                  d="M20 7c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1z"
                ></path>
                <circle fill="#fff" cx="6" cy="18" r="1"></circle>
                <path
                  fill="#fff"
                  d="M20 13c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1zM20 19c0 .55-.45 1-1 1h-8.01c-.55-.01-.99-.45-.99-1s.44-.99.99-1H19c.55 0 1 .45 1 1z"
                ></path>
                <path
                  fill="#fff"
                  d="M22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 21.5c0 .276-.224.5-.5.5h-19c-.276 0-.5-.224-.5-.5v-19c0-.276.224-.5.5-.5h19c.276 0 .5.224.5.5v19z"
                ></path>
              </g>
            </svg>
          )}
        </div>

        {/* {panel === "publish" && ( */}
        <button
          className={dash["pub-btn"]}
          onClick={publish}
          disabled={status.state === "loading"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path
              fill="#fff"
              d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2m0-2C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z"
            />
            <path
              fill="#fff"
              d="M10.5 16.5c-.42 0-.82-.176-1.094-.484l-2.963-2.97c-.274-.26-.443-.653-.443-1.06 0-.405.17-.798.462-1.078.482-.513 1.557-.55 2.113.037l1.925 1.93 4.943-4.958c.52-.55 1.575-.57 2.132.02.256.242.425.634.425 1.04 0 .402-.164.79-.45 1.068l-5.993 6.012c-.238.267-.637.443-1.057.443z"
            />
          </svg>
          <span>
            {status.state === "loading" ? "Publishing..." : "Publish"}
          </span>
        </button>
        {/* )} */}
      </div>
    </>
  );
};

const MenuIcon = () => {
  return (
    <svg height="24px" viewBox="0 -960 960 960" width="24px" fill="#535558">
      <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
    </svg>
  );
};
const SearchIcon = () => {
  return (
    <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none">
      <path
        d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z"
        stroke="#535558"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
const WriteIcon = () => {
  return (
    <svg width="24" height="24" viewBox="0 0 25 25" fill="#535558">
      <path
        d="M1 22C1 21.4477 1.44772 21 2 21H22C22.5523 21 23 21.4477 23 22C23 22.5523 22.5523 23 22 23H2C1.44772 23 1 22.5523 1 22Z"
        fill="#535558"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.3056 1.87868C17.1341 0.707107 15.2346 0.707107 14.063 1.87868L3.38904 12.5526C2.9856 12.9561 2.70557 13.4662 2.5818 14.0232L2.04903 16.4206C1.73147 17.8496 3.00627 19.1244 4.43526 18.8069L6.83272 18.2741C7.38969 18.1503 7.89981 17.8703 8.30325 17.4669L18.9772 6.79289C20.1488 5.62132 20.1488 3.72183 18.9772 2.55025L18.3056 1.87868ZM15.4772 3.29289C15.8677 2.90237 16.5009 2.90237 16.8914 3.29289L17.563 3.96447C17.9535 4.35499 17.9535 4.98816 17.563 5.37868L15.6414 7.30026L13.5556 5.21448L15.4772 3.29289ZM12.1414 6.62869L4.80325 13.9669C4.66877 14.1013 4.57543 14.2714 4.53417 14.457L4.0014 16.8545L6.39886 16.3217C6.58452 16.2805 6.75456 16.1871 6.88904 16.0526L14.2272 8.71448L12.1414 6.62869Z"
        fill="#535558"
      />
    </svg>
  );
};

export { NavUtil, PubUtil, MenuIcon, SearchIcon, WriteIcon };
