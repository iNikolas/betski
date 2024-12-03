import { Input } from "@/shared/Input";
import st from "./UpdateUser.module.scss";
import { Button } from "@/shared/Button";
import { ButtonSize, ButtonVariant } from "@/shared/Button/types";

const UpdateUser = () => {
  return (
    <div className={st.container}>
      <h2 className={st.title}>Your mail</h2>
      <Input className={st.input} placeholder={"Enter your mail address"} />
      <h2 className={st.title}>Your name</h2>
      <Input className={st.input} placeholder={"Enter your name"} />
      <Button variant={ButtonVariant.SOLID} size={ButtonSize.M}>
        Confirm
      </Button>
    </div>
  );
};

export default UpdateUser;
