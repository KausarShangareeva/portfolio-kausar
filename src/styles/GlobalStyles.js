import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg: #f7f7f7;
    --surface: #ffffff;
    --line: #dcdcdc;
    --text: #111111;
    --muted: #5f5f5f;
    --header: 64px;
  }

  *, *::after, *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    font-family: "Montserrat Variable", "Montserrat", sans-serif;
    background-color: var(--bg);
    color: var(--text);
    font-size: 16px;
    line-height: 1.5;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  img {
    display: block;
    max-width: 100%;
  }

  :focus-visible {
    outline: 3px solid #0a7cff;
    outline-offset: 3px;
  }

  main:focus {
    outline: none;
  }
`;
