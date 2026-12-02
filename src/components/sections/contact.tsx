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

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title="联系"
        desc="Contact"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="min-w-7xl bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">留言</CardTitle>
            <CardDescription>
              {config.email ? (
                <>
                  也可以直接发邮件到{" "}
                  <a
                    target="_blank"
                    href={`mailto:${config.email}`}
                    className="text-gray-200 cursor-can-hover rounded-lg"
                  >
                    {config.email.replace(/@/g, "(at)")}
                  </a>
                  ，或在这里留下你的信息。
                </>
              ) : (
                "欢迎通过表单留言。You can leave a message with the form."
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
