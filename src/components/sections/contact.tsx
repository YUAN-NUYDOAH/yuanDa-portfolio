"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLocale } from "@/components/i18n/locale-provider";
import ReadablePanel from "../ui/readable-panel";
import { Button } from "../ui/button";
import Link from "next/link";

const ContactSection = () => {
  const { t } = useLocale();
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={t.contact.title}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 z-[9999] mx-4">
        {config.social.github && (
          <ReadablePanel className="mt-10 md:mt-20 md:order-1">
            <h3 className="text-2xl font-semibold">{t.contact.githubHeading}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t.contact.githubBody}
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link href={config.social.github} target="_blank" rel="noreferrer">
                {t.contact.githubCta}
              </Link>
            </Button>
          </ReadablePanel>
        )}
        <Card className="min-w-7xl bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20 md:order-2">
          <CardHeader>
            <CardTitle className="text-4xl">{t.contact.heading}</CardTitle>
            <CardDescription>
              {config.email ? (
                <>
                  {t.contact.descriptionBeforeEmail}{" "}
                  <a
                    target="_blank"
                    href={`mailto:${config.email}`}
                    className="text-gray-200 cursor-can-hover rounded-lg"
                  >
                    {config.email.replace(/@/g, "(at)")}
                  </a>
                  {t.contact.descriptionAfterEmail}
                </>
              ) : (
                t.contact.description
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-xs text-muted-foreground">{t.contact.formNote}</p>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;