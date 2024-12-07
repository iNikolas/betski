import React from "react";

import { useNavbarOpenStore } from "../../header/store";

export function useHandleCloseOnEscKeyDown() {
  const { open, stateToggled } = useNavbarOpenStore();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        stateToggled();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, stateToggled]);
}
