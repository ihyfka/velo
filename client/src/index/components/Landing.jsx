import { LandingNav } from "./Nav";
import { LandingSection } from "./Section";
import { LandingFooter } from "./Footer";
export const Landing = ({ openSignIn, openSignUp }) => {
  return (
    <>
      <LandingNav openSignIn={openSignIn} />
      <LandingSection openSignUp={openSignUp} />
      <LandingFooter />
    </>
  );
};
