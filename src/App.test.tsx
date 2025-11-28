import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

const onSubmitMock = vi.fn();

beforeEach(() => {
    render(<App onSubmit={onSubmitMock} />);
});

afterEach(() => {
    vi.clearAllMocks();
});

it("renders the component", () => {
    expect(screen.getByTestId("app-form")).toBeInTheDocument();
});

it("renders the first name input", () => {
    expect(screen.getByTestId("first-name-input")).toBeInTheDocument();
});

describe("When the first name is empty", () => {
    beforeEach(() => {
        // Fire Submit
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it("render the error message", () => {
        expect(screen.getByTestId("first-name-error")).toHaveTextContent("First name is required");
    });

    it("does not call onSubmit", () => {
        expect(onSubmitMock).not.toHaveBeenCalled();
    });
});

describe("When fill the first name", () => {
    beforeEach(() => {
        fireEvent.change(screen.getByTestId("first-name-input"), { target: { value: "John" } });
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it("does not render the error message", () => {
        expect(screen.queryByTestId("first-name-error")).not.toBeInTheDocument();
    });
});

it("renders the last name input", () => {
    expect(screen.getByTestId("last-name-input")).toBeInTheDocument();
});

describe("When the last name is empty", () => {
    beforeEach(() => {
        // Fire Submit
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it("render the error message", () => {
        expect(screen.getByTestId("last-name-error")).toBeInTheDocument();
    });

    it("does not call onSubmit", () => {
        expect(onSubmitMock).not.toHaveBeenCalled();
    });
});

describe("When fill the last name", () => {
    beforeEach(() => {
        fireEvent.change(screen.getByTestId("last-name-input"), { target: { value: "Doe" } });
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it("does not render the error message", () => {
        expect(screen.queryByTestId("last-name-error")).not.toBeInTheDocument();
    });
});

it("renders the profession dropdown", () => {
    const element = screen.getByTestId("app-form").querySelector(`select[data-testid="profession-dropdown"]`);
    expect(element).toBeInTheDocument();
});

describe("When the profession is empty", () => {
    beforeEach(() => {
        // Fire Submit
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it("render the error message", () => {
        expect(screen.getByTestId("profession-error")).toHaveTextContent("Profession is required");
    });

    it("does not call onSubmit", () => {
        expect(onSubmitMock).not.toHaveBeenCalled();
    });
});

describe("When select a profession", () => {
    beforeEach(() => {
        // const dropdown = screen.getByTestId("profession-dropdown") as HTMLSelectElement;
        // fireEvent.change(dropdown, { target: { value: "developer" } });
        // fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it.todo("does not render the error message", () => {
        expect(screen.queryByTestId("profession-error")).not.toBeInTheDocument();
    });
});

describe("When fill all the form and submit", () => {
    beforeEach(() => {
        fireEvent.change(screen.getByTestId("first-name-input"), { target: { value: "John" } });
        fireEvent.change(screen.getByTestId("last-name-input"), { target: { value: "Doe" } });
        // const dropdown = screen.getByTestId("profession-dropdown") as HTMLSelectElement;
        // fireEvent.change(dropdown, { target: { value: "developer" } });
        // Fire Submit
        fireEvent.click(screen.getByTestId("btn-submit"));
    });

    it.todo("calls onSubmit with form values", () => {
        expect(onSubmitMock).toHaveBeenCalledWith({
            firstName: "John",
            lastName: "Doe",
            profession: "developer",
        });
    });
});
