import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import ReadablePanel from "../ui/readable-panel";
import { useLocale } from "@/components/i18n/locale-provider";

const AboutSection = () => {
  const { t } = useLocale();
  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center py-20 md:py-28"
    >
      <div className="w-full max-w-3xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title={t.about.title}
          className="mb-10 md:mb-14 mt-0"
        />
        <ReadablePanel className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
          {t.about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </ReadablePanel>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
