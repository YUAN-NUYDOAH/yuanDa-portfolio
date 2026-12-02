import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const AboutSection = () => {
  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center py-20 md:py-28"
    >
      <div className="w-full max-w-3xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title="关于"
          desc="About"
          className="mb-10 md:mb-14 mt-0"
        />
        <div className="space-y-8 text-base md:text-lg leading-relaxed text-muted-foreground">
          <div className="space-y-2">
            <p className="text-foreground">浙江传媒学院</p>
            <p>电视与视听艺术学院（纪录片学院）</p>
            <p>虚拟现实技术 · 大三</p>
            <p className="font-mono text-sm text-muted-foreground/90">
              2024.09 – 2028.06
            </p>
            <p className="text-sm md:text-base text-muted-foreground/80">
              Junior at Communication University of Zhejiang, School of
              Television and Audiovisual Arts (School of Documentary), majoring
              in Virtual Reality Technology.
            </p>
          </div>
          <div className="space-y-2">
            <p>
              目前在 Pixel Move 实习，参与面向女性用户的 AI 交互叙事产品
              Walala。参与创作者 Agent 开发，并主导产品数据后台。
            </p>
            <p className="text-sm md:text-base text-muted-foreground/80">
              Currently a fullstack intern at Pixel Move, working on Walala:
              contributing to the creator agent, and independently owning the
              product data dashboard.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
