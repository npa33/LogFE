import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { signInAction } from "../../../app/authSlice";
import { REGEX_EMAIL } from "../../../constant";
import { LoginForm } from "../../../models/user";

function SignInComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const dispatch = useDispatch();

  const _onSubmit = handleSubmit((data: LoginForm) => {
    dispatch(signInAction(data) as any);
  });
  return (
    <div className="form-container sign-in-container">
      <form onSubmit={_onSubmit}>
        <h1>BI - Đăng nhập</h1>
        <input
          placeholder="username"
          className={errors.userName?.message ? "error" : ""}
          {...register("userName", {
            required: { value: true, message: "Tài khoản không được để trống" },
            // pattern: {
            //   value: REGEX_EMAIL,
            //   message: "Định dạng email không chính xác",
            // },
          })}
        />
        <span className="message-error">{errors.userName?.message}</span>
        <input
          type="passWord"
          className={errors.passWord?.message ? "error" : ""}
          placeholder="Password"
          {...register("passWord", {
            required: {
              value: true,
              message: "Mật khẩu không được để trống",
            },
            minLength: {
              value: 6,
              message: "Password phải có ít nhất 6 kí tự",
            },
          })}
        />
        <span className="message-error">{errors.passWord?.message}</span>
        {/* <a className="textForgot" href="/login">
          Quên mật khẩu?
        </a> */}
        <button>Đăng nhập</button>
      </form>
    </div>
  );
}

export default SignInComponent;
