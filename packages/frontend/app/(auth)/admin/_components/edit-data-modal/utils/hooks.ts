import React from "react";

import { useEditViewModalStore } from "../../../store";

export function useValue() {
  const { view } = useEditViewModalStore();
  const [value, setValue] = React.useState("");
  React.useEffect(() => {
    if (!view) {
      setValue("");
    }
  }, [view]);

  return [value, setValue] as const;
}
