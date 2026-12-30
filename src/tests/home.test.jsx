import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "../App.jsx";

describe("Home page", () => {
    test("loads and renders the navbar, all section headings, and footer", () => {
        render(<App />);

        // Navbar
        expect(screen.getByRole("banner")).toBeInTheDocument();
        expect(screen.getByRole("navigation")).toBeInTheDocument();

        // Hero
        expect(
            screen.getByRole("heading", { level: 1, name: /nature,\s*refined\./i })
        ).toBeInTheDocument();

        // Introduction
        expect(
            screen.getByRole("heading", { level: 2, name: /a deeper connection\s*to nature\./i })
        ).toBeInTheDocument();

        // Menu Preview
        expect(
            screen.getByRole("heading", { level: 2, name: /crafted by nature\.\s*refined by us\./i })
        ).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { level: 3, name: /scallop/i })
        ).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { level: 3, name: /forest & earth/i })
        ).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { level: 3, name: /the sweet ending/i })
        ).toBeInTheDocument();

        // Gallery Preview
        expect(
            screen.getByRole("heading", { level: 2, name: /moments worth\s*savouring\./i })
        ).toBeInTheDocument();

        // Reservations CTA
        expect(
            screen.getByRole("heading", { level: 2, name: /an evening\s*worth remembering\./i })
        ).toBeInTheDocument();

        // Footer
        expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });
});
