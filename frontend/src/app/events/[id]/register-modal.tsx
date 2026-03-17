"use client";

import { useState } from "react";
import { API_BASE } from "@/lib/api";
import type {
  RegistrationErrors,
} from "../types";
import type { RegistrationFormState } from "../validation";
import { registrationSchema } from "../validation";

type Props = {
  eventId: string;
};

export function RegisterModal({ eventId }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<RegistrationFormState>({
    fullName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function validate(values: RegistrationFormState): RegistrationErrors {
    const result = registrationSchema.safeParse(values);

    if (result.success) {
      return {};
    }

    const fieldErrors: RegistrationErrors = {};

    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !(field in fieldErrors)) {
        fieldErrors[field as keyof RegistrationFormState] = issue.message;
      }
    }

    return fieldErrors;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSuccessMessage(null);
    setErrors({});

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/events/${eventId}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const body = await res.json().catch(() => null);

      if (!res.ok || !body?.success) {
        setErrors({
          general: body?.message || "Не вдалося відправити реєстрацію",
        });
        return;
      }

      setSuccessMessage("Реєстрація успішна");
      setForm({
        fullName: "",
        email: "",
        phone: "",
      });
    } catch {
      setErrors({
        general: "Сталася помилка під час запиту",
      });
    } finally {
      setSubmitting(false);
    }
  }

  function closeModal() {
    setOpen(false);
    setErrors({});
    setSuccessMessage(null);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Register
      </button>

      {open && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-900">
                Реєстрація на подію
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="text-xs text-zinc-500 hover:text-zinc-800"
              >
                Закрити
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-700">
                  Full name
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="h-9 w-full rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500">{errors.fullName}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-700">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="h-9 w-full rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-700">
                  Phone
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="h-9 w-full rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
                />
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone}</p>
                )}
              </div>

              {errors.general && (
                <p className="text-xs text-red-500">{errors.general}</p>
              )}

              {successMessage && (
                <p className="text-xs text-emerald-600">{successMessage}</p>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-9 rounded-md border border-zinc-200 px-3 text-xs text-zinc-700 hover:bg-zinc-50"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-9 rounded-md bg-zinc-900 px-4 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-70"
                >
                  {submitting ? "Надсилання..." : "Надіслати"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

