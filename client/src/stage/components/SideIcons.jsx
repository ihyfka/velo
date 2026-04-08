const HomeIcon = () => {
  return (
    <>
      <svg width="25" height="25" viewBox="0 0 1024 1024">
        <path
          stroke="#fff" /* sub color:#494c4e; */
          strokeWidth="1"
          fill="#6b6b6b"
          d="M512 128 128 447.936V896h255.936V640H640v256h255.936V447.936z"
        />
      </svg>
    </>
  );
};
const LibraryIcon = () => {
  return (
    <>
      <svg
        width="25"
        height="25"
        fill="#6b6b6b"
        strokeOpacity="0"
        viewBox="0 0 40 40"
      >
        <path d="M12.75,3H5.25A1.15,1.15,0,0,0,4,4V33H14V4A1.15,1.15,0,0,0,12.75,3Z"></path>
        <path d="M33.77,31.09l-6.94-18.3a1,1,0,0,0-1.29-.58L22,13.59V9a1,1,0,0,0-1-1H16V33h6V14.69L28.93,33Z"></path>
        <rect x="0" y="0" fillOpacity="0" />
      </svg>
    </>
  );
};
const InboxIcon = () => {
  return (
    <>
      <svg
        fill="#6b6b6b"
        viewBox="0 0 32 32"
        stroke="#6b6b6b"
        strokeWidth="0.5"
        width="25"
        height="25"
      >
        <g strokeWidth="0"></g>
        <g strokeLinecap="round" strokeLinejoin="round"></g>
        <g>
          <g>
            <path d="M29,6H3L2.92,6a.78.78,0,0,0-.21,0l-.17.07a.65.65,0,0,0-.15.1.67.67,0,0,0-.15.14l-.06.06a.36.36,0,0,0,0,.09,1.08,1.08,0,0,0-.08.19A1.29,1.29,0,0,0,2,6.9S2,7,2,7V25a1,1,0,0,0,1,1H29a1,1,0,0,0,1-1V7A1,1,0,0,0,29,6ZM16,14.81,6.2,8H27.09ZM4,24V8.91l11.43,7.91,0,0a1.51,1.51,0,0,0,.18.09l.08,0A1.09,1.09,0,0,0,16,17h0a1,1,0,0,0,.41-.1l.07,0,0,0L28,9.79V24Z"></path>
          </g>
        </g>
      </svg>
    </>
  );
};
const MetricsIcon = () => {
  return (
    <>
      <svg
        width="25"
        height="27"
        viewBox="-1.2 -1.2 22.40 22.40"
        fill="none"
        transform="rotate(0)matrix(1, 0, 0, 1, 0, 0)"
        stroke="#6b6b6b"
        strokeWidth="1.3"
      >
        <g strokeWidth="0"></g>
        <g
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#6b6b6b"
          strokeWidth="0.16"
        ></g>
        <g>
          <path
            fill="#6b6b6b"
            d="M9 17a1 1 0 102 0H9zm2-14a1 1 0 10-2 0h2zM3 17a1 1 0 102 0H3zm2-7a1 1 0 00-2 0h2zm10 7a1 1 0 102 0h-2zm2-10a1 1 0 10-2 0h2zm-6 10V3H9v14h2zm-6 0v-7H3v7h2zm12 0V7h-2v10h2z"
          ></path>
        </g>
      </svg>
    </>
  );
};
const HelpIcon = () => {
  return (
    <>
      <svg
        fill="#6b6b6b"
        viewBox="0 0 52.00 52.00"
        stroke="#6b6b6b"
        strokeWidth="0.05"
        width="20"
        height="20"
      >
        <g strokeWidth="0"></g>
        <g strokeLinecap="round" strokeLinejoin="round"></g>
        <g>
          <g>
            <path d="m49.83 32.45a1.43 1.43 0 0 0 -1.39-1.45h-12a1.43 1.43 0 0 0 -1.44 1.44v1.44a1.43 1.43 0 0 0 1.4 1.44h6.14l-11 11a1.42 1.42 0 0 0 0 2l1 1a1.54 1.54 0 0 0 1.09.45 1.32 1.32 0 0 0 .94-.38l11-11v6a1.43 1.43 0 0 0 1.43 1.44h1.53a1.43 1.43 0 0 0 1.47-1.4z"></path>
            <path d="m19.91 32.07h-4.08a1.12 1.12 0 0 1 -1.15-1.07v-1.3a8.18 8.18 0 0 1 5.47-7.7 6.16 6.16 0 0 0 2.61-1.71 6.56 6.56 0 0 0 -9.38-9.15 5.77 5.77 0 0 0 -1.88 3.6 1.17 1.17 0 0 1 -1.23.89h-4.08a1.17 1.17 0 0 1 -1.19-1.17v-.1a13.31 13.31 0 0 1 3.89-8.08 13.38 13.38 0 0 1 9.55-3.68 13.1 13.1 0 0 1 4 25.39 1.83 1.83 0 0 0 -1.23 1.63v1.23a1.27 1.27 0 0 1 -1.3 1.22zm1.3 8.57a1.24 1.24 0 0 1 -1.21 1.23h-4.09a1.27 1.27 0 0 1 -1.23-1.23v-4.08a1.25 1.25 0 0 1 1.23-1.22h4.09a1.25 1.25 0 0 1 1.22 1.22z"></path>
          </g>
        </g>
      </svg>
    </>
  );
};

export { HomeIcon, LibraryIcon, InboxIcon, MetricsIcon, HelpIcon };
