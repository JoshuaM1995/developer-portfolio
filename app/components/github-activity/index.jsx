import GitHubCalendar from "react-github-calendar";

const explicitTheme = {
  dark: ["#191a28", "#0b7a5a", "#0d926b", "#12c28f", "#16F3B3"],
  // dark: ["#191a28", "#5e1d3d", "#8e2b5c", "#bd3a7a", "#ec4899"],
};

const GithubActivitySection = () => {
  return (
    <section className="relative w-screen left-1/2 right-1/2 -mx-[50vw] py-12 lg:py-16 border-t border-[#25213b]">
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            GitHub Activity
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="flex justify-center items-center">
        <GitHubCalendar
          username="joshuam1995"
          colorScheme="dark"
          theme={explicitTheme}
        />
      </div>
    </section>
  );
};

export default GithubActivitySection;
