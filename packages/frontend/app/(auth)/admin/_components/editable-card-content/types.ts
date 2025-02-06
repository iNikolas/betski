import React from "react";

import { EditView } from "../../types";

export interface EditableCardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  view: EditView;
}
