import { Flex } from "../index";
import { FlexProps } from "../types";

type HStackProps = Omit<FlexProps, "direction">;

export const HStack = (props: HStackProps) => {
  return <Flex direction="row" {...props} />;
};
