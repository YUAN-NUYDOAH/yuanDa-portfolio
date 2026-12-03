import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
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
        <div className="space-y-8 text-base md:text-lg leading-relaxed text-muted-foreground">
          <div className="space-y-2">
            <p className="text-foreground">{t.about.school}</p>
            <p>{t.about.college}</p>
            <p>{t.about.major}</p>
            <p className="font-mono text-sm text-muted-foreground/90">
              2024.09 – 2028.06
            </p>
          </div>
          <div className="space-y-2">
            <p>{t.about.intern}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
