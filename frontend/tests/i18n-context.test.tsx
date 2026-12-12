import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { I18nProvider, useI18n } from "@/lib/i18n/context";

function LocaleButton() {
  const { locale, setLocale } = useI18n();
  return <button onClick={() => setLocale("am")}>{locale}</button>;
}

describe("I18nProvider", () => {
  it("updates the active locale when the stored preference changes", () => {
    localStorage.setItem("locale", "en");
    render(
      <I18nProvider>
        <LocaleButton />
      </I18nProvider>,
    );

    act(() => {
      localStorage.setItem("locale", "am");
      window.dispatchEvent(new StorageEvent("storage", { key: "locale" }));
    });

    expect(screen.getByRole("button")).toHaveTextContent("am");
  });

  it("persists locale changes made through the context", () => {
    localStorage.setItem("locale", "en");
    render(
      <I18nProvider>
        <LocaleButton />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByRole("button"));

    expect(localStorage.getItem("locale")).toBe("am");
    expect(screen.getByRole("button")).toHaveTextContent("am");
  });
});
