import { Flex } from "../index";
import { FlexProps } from "../types";

type VStackProps = Omit<FlexProps, "direction">;

export const VStack = (props: VStackProps) => {
  const { align = "start" } = props;
  return <Flex direction="column" {...props} align={align} />;
};
