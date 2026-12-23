# Forms with React Hook Form

A free React lesson from CoderGallery: https://codergallery.com/learn/react/forms-with-react-hook-form

Manually managing many inputs gets verbose. **React Hook Form** + **Zod** is the modern standard:
- Minimal re-renders
- Built-in validation
- Type-safe schemas

For controlled UI inputs (e.g. shadcn), use the `<Controller>` component.

## Example

```jsx
import { useForm } from "react-hook-form";

function SignupForm() {
  const { register, handleSubmit, formState: { errors } } =
    useForm({ defaultValues: { email: "", password: "" }});

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: "Required" })} />
      {errors.email && <span>{errors.email.message}</span>}
      <input type="password"
        {...register("password", { minLength: { value: 8, message: "Min 8 chars" }})} />
      <button type="submit">Sign up</button>
    </form>
  );
}
```

Output:

```
A signup form with inline validation messages
```
