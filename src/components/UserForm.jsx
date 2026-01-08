import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { userSchema } from "../schema/userSchema";

function UserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(userSchema),
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>User Form</h2>

      <div>
        <label>Name</label><br />
        <input type="text" {...register("name")} />
        <p style={{ color: "red" }}>{errors.name?.message}</p>
      </div>

      <div>
        <label>Email</label><br />
        <input type="email" {...register("email")} />
        <p style={{ color: "red" }}>{errors.email?.message}</p>
      </div>

      <div>
        <label>Password</label><br />
        <input type="password" {...register("password")} />
        <p style={{ color: "red" }}>{errors.password?.message}</p>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default UserForm;
