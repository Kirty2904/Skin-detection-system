import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    /* Light theme variables */
    --background: #f7fafc;
    --text-primary: #2d3748;
    --text-secondary: #4a5568;
    --accent: #4299e1;
    --card-bg: #ffffff;
    --card-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    --hero-bg: linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%);
    --navbar-bg: rgba(255, 255, 255, 0.9);
    --footer-bg: #f7fafc;
  }

  .dark-theme {
    /* Dark theme variables */
    --background: #1a202c;
    --text-primary: #f7fafc;
    --text-secondary: #e2e8f0;
    --accent: #63b3ed;
    --card-bg: #2d3748;
    --card-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    --hero-bg: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
    --navbar-bg: rgba(26, 32, 44, 0.9);
    --footer-bg: #2d3748;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    background: var(--background);
    color: var(--text-primary);
    line-height: 1.6;
    overflow-x: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  a {
    text-decoration: none;
    color: inherit;
    transition: color 0.3s ease;
  }
  
  button {
    cursor: pointer;
    font-family: inherit;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    color: var(--text-primary);
    transition: color 0.3s ease;
  }
  
  p {
    color: var(--text-secondary);
    transition: color 0.3s ease;
  }
  
  img {
    max-width: 100%;
    height: auto;
  }
  
  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
  
  section {
    padding: 80px 0;
  }
  
  @media (max-width: 768px) {
    section {
      padding: 60px 0;
    }
  }
`;

export default GlobalStyles;