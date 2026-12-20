import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm/RegisterForm";

export const metadata: Metadata = {
  title: "Реєстрація",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
