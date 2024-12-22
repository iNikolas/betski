import React from "react";
import Markdown from "react-markdown";

import { promises as fs } from "fs";

export default async function Page() {
  const markdown = await fs.readFile(
    process.cwd() + "/data/terms-and-conditions.md",
    "utf8"
  );
  return (
    <div className="grow overflow-y-auto py-3 w-full">
      <Markdown className="prose prose-sm mx-auto [&_p]:text-start [&_h3]:text-start">
        {markdown}
      </Markdown>
    </div>
  );
}
