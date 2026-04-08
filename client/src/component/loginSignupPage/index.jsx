import bgImg from "../../assets/staticImages/loginLibLogo.png";
import Login from "./rightPart(forms)/login";
import LeftText from "./leftPart(text)/leftText";

const Home = () => {
  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center px-6 md:px-12 lg:px-16"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row w-full max-w-[1400px] justify-between gap-10 lg:gap-0">

        {/* Left Text (Hidden on mobile) */}
        <div className="hidden lg:flex flex-1 justify-start text-left lg:ml-32">
          <LeftText />
        </div>

        {/* Login Form */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <Login />
        </div>

      </div>
    </div>
  );
};

export default Home;
