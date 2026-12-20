import styled from "styled-components";
import Navbar from "./components/layout/Navbar";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import ProjectsPage from "./components/pages/ProjectsPage";
import ConnectPage from "./components/pages/ConnectPage";

export default function App() {
  return (
    <>
      <StyledHeader>
        <Navbar />
      </StyledHeader>
      <main>
        <StyledSection id="home" $minHeight="100vh">
          <HomePage />
        </StyledSection>

        <StyledSection id="about">
          <AboutPage />
        </StyledSection>

        <StyledSection id="projects">
          <ProjectsPage />
        </StyledSection>

        <StyledSection id="connect">
          <ConnectPage />
        </StyledSection>
      </main>
      <StyledFooter>
        Built with React & Vite | Stephan Model | 2025
      </StyledFooter>
    </>
  );
}

const StyledHeader = styled.header`
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: var(--backgroundColor-primary);
`;

const StyledSection = styled.section`
  min-height: ${({ $minHeight }) => $minHeight || "90vh"};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 40px;
  gap: 10px;
  scroll-margin-top: var(--navbar-height);
`;

const StyledFooter = styled.footer`
  position: relative;
  bottom: -10;
  z-index: 1;
  margin: 25px;
`;
