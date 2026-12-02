import { AWARDS, OTHER_AWARDS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { PhotoGallery } from "@/components/photo-lightbox";

const AwardsSection = () => {
  return (
    <SectionWrapper
      id="awards"
      className="flex flex-col items-center justify-center py-20 md:min-h-[80vh]"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="awards"
          title="奖项"
          desc="Awards"
          className="mb-12 md:mb-16 mt-0"
        />
        <ul className="flex flex-col gap-5">
          {AWARDS.map((award, index) => (
            <motion.li
              key={award.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, margin: "-40px" }}
            >
              <Card className="bg-card text-card-foreground border-border shadow-sm">
                <CardContent className="flex flex-col gap-4 py-5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <p className="text-lg font-medium tracking-tight">
                        {award.title}
                      </p>
                      {award.detail && (
                        <p className="text-sm text-foreground/80">{award.detail}</p>
                      )}
                      {award.meta && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {award.meta}
                        </p>
                      )}
                      {award.metaEn && (
                        <p className="text-xs text-muted-foreground/75 leading-relaxed">
                          {award.metaEn}
                        </p>
                      )}
                    </div>
                    <p className="font-mono text-xs text-muted-foreground shrink-0">
                      {award.year}
                    </p>
                  </div>
                  {award.photos && award.photos.length > 0 && (
                    <PhotoGallery photos={award.photos} variant="thumbs" />
                  )}
                </CardContent>
              </Card>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 md:mt-16">
          <h3 className="mb-4 text-sm uppercase tracking-[0.18em] text-muted-foreground">
            其他
          </h3>
          <ul className="flex flex-col divide-y divide-border/70 border-y border-border/70">
            {OTHER_AWARDS.map((award) => (
              <li
                key={award.id}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-3.5"
              >
                <div className="space-y-1 min-w-0 pr-4">
                  <p className="text-sm md:text-base text-foreground/90">
                    {award.title}
                  </p>
                  {award.detail && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {award.detail}
                    </p>
                  )}
                  {award.metaEn && (
                    <p className="text-xs text-muted-foreground/75">{award.metaEn}</p>
                  )}
                </div>
                <p className="font-mono text-xs text-muted-foreground shrink-0">
                  {award.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AwardsSection;
