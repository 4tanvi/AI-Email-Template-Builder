import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUserDetail } from "@/app/provider";
import { Prompt } from "@/constants"; 

function AIInputBox() {
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const SaveTemplate = useMutation(api.emailTemplate.SaveTemplate);

  const { userDetail } = useUserDetail();
  const router = useRouter();

  const OnGenerate = async () => {
    const PROMPT = `${Prompt.EMAIL_PROMPT}\n- ${userInput}`;
    const tid = uuidv4();
    setLoading(true);

    try {
      const result = await axios.post("/api/ai-email-generate", {
        prompt: PROMPT,
      });

      console.log("AI result:", result.data);

      const resp = await SaveTemplate({
        tid,
        design: result.data,
        email: userDetail?.email,
        description: userInput,
      });

      console.log("Saved template:", resp);

      router.push(`/editor/${tid}`);
    } catch (e) {
      console.error("Error generating template:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-5">
      <p className="mb-2">
        Provide details about the email template you'd like to create
      </p>
      <Textarea
        placeholder="Start writing here"
        rows={5} // 
        className="text-xl"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />
      <Button
        className="w-full mt-7"
        disabled={userInput.length === 0 || loading}
        onClick={OnGenerate}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="animate-spin" /> Please wait...
          </span>
        ) : (
          "Generate"
        )}
      </Button>
    </div>
  );
}

export default AIInputBox;
