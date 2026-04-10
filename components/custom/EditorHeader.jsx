"use client";
import React from "react";
import { Code, Monitor, Smartphone } from "lucide-react";
import { Button } from "../ui/button";
import { useEmailTemplate, useScreenSize } from "@/app/provider";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";
import Image from "next/image";

function EditorHeader() {
  const { screenSize, SetScreenSize } = useScreenSize();
  const updateEmailTemplate = useMutation(api.emailTemplate.UpdateTemplateDesign);
  const { templateId } = useParams();
  const { emailTemplate } = useEmailTemplate();

  const onSaveTemplate = async () => {
    try {
      await updateEmailTemplate({
        tid: templateId,
        design: emailTemplate,
      });
      console.log("Template saved successfully");
    } catch (error) {
      console.error("Error saving template:", error);
    }
  };

  return (
    <div className="p-4 shadow-sm flex justify-between items-center">
      <Image src="/logo.svg" alt="logo" width={160} height={150} />

      <div className="flex gap-3">
        <Button
          variant="ghost"
          onClick={() => SetScreenSize("desktop")}
          className={`${screenSize === "desktop" ? "bg-purple-100 text-primary" : ""}`}
        >
          <Monitor /> Desktop
        </Button>
        <Button
          variant="ghost"
          onClick={() => SetScreenSize("mobile")}
          className={`${screenSize === "mobile" ? "bg-purple-100 text-primary" : ""}`}
        >
          <Smartphone /> Mobile
        </Button>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" className="hover:text-primary">
          <Code />
        </Button>
        <Button variant="outline">Send Test Email</Button>
        <Button onClick={onSaveTemplate}>Save Template</Button>
      </div>
    </div>
  );
}

export default EditorHeader;
