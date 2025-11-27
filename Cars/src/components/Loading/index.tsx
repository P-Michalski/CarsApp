import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SplitText from "@/components/SplitText";
import { useTheme } from "../theme-provider";

export const Loading = () => {
  const theme = useTheme();
  const lottieUrl =
    theme.theme === "dark"
      ? "https://lottie.host/fb94f57b-f376-4c18-aaa5-e91b3724ac07/6CwkGliSds.lottie"
      : "https://lottie.host/0877b310-00ad-4db9-9ae6-c19f4fc5fd89/D2EAyT3sed.lottie";
  return (
    <div className="flex flex-col w-full min-h-screen h-full justify-center items-center">
      <DotLottieReact
        src={lottieUrl}
        autoplay
        className="xl:w-3/5 lg:w-4/5 md:w-4/5 sm:w-full h-auto"
      />
      <SplitText
        text="Loading..."
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-center pb-10"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
      />
    </div>
  );
};
