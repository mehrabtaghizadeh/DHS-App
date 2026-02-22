import { Controller, Control, RegisterOptions } from "react-hook-form";
import { Input } from "./Input";

type FormInputProps = {
  name: string;
  control: Control<any>;
  rules?: RegisterOptions;

  /** pass icon directly to Input */
  icon?: React.ComponentProps<typeof Input>["icon"];
} & React.ComponentProps<typeof Input>;

export function FormInput({
  name,
  control,
  rules,
  icon,
  ...props
}: FormInputProps) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <Input
          {...props}
          {...field}
          value={field.value ?? ""}
          onChangeText={field.onChange}
          error={fieldState.error?.message}
          icon={icon}
        />
      )}
    />
  );
}