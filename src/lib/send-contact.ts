"use server";

import { findErrors, TRAP_FIELD, type ContactState } from "./contact-form";

/** Приймає форму заявки: перевіряє поля. Листа поки не надсилає, це наступний крок. */
export async function sendContact(formData: FormData): Promise<ContactState> {
  // Пастку заповнює лише бот: відповідаємо як на успіх і нічого не робимо.
  if (formData.get(TRAP_FIELD)) return { status: "success" };

  return findErrors(formData) ?? { status: "success" };
}
