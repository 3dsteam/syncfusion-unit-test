import { DataManager } from "@syncfusion/ej2-data";
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { DropDownListComponent, type ChangeEventArgs } from "@syncfusion/ej2-react-dropdowns";
import { TextBoxComponent, type ChangedEventArgs } from "@syncfusion/ej2-react-inputs";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

interface IAppProps {
    onSubmit?: (args: unknown) => void;
}

export default function App(props: IAppProps) {
    const professions = [
        { label: "Developer", value: "developer" },
        { label: "Designer", value: "designer" },
        { label: "Product Manager", value: "product_manager" },
    ];

    interface IFormValues {
        firstName: string;
        lastName: string;
        profession: string;
    }

    const form = useForm({
        defaultValues: {
            firstName: "",
            lastName: "",
            profession: "",
        } as IFormValues,
        onSubmit: ({ value }) => props.onSubmit?.(value),
    });

    const { Field, Subscribe } = form;

    return (
        <div>
            <h1>Hello, World!</h1>
            <hr />
            <form
                data-testid="app-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    form.handleSubmit();
                }}
            >
                <Field name="firstName" validators={{ onChange: z.string().nonempty("First name is required") }}>
                    {(field) => (
                        <div>
                            <label>First Name:</label>
                            <TextBoxComponent
                                data-testid="first-name-input"
                                placeholder="First name"
                                floatLabelType="Auto"
                                value={field.state.value}
                                change={(args: ChangedEventArgs) => field.setValue(args.value ?? "")}
                            />

                            {!field.state.meta.isValid && (
                                <div data-testid="first-name-error">
                                    {field.state.meta.errors.map((error) => error?.message).join(", ")}
                                </div>
                            )}
                        </div>
                    )}
                </Field>
                <Field name="lastName" validators={{ onChange: z.string().nonempty("Last name is required") }}>
                    {(field) => (
                        <div>
                            <label>Last Name:</label>
                            <TextBoxComponent
                                data-testid="last-name-input"
                                placeholder="Last name"
                                floatLabelType="Auto"
                                value={field.state.value}
                                change={(args: ChangedEventArgs) => field.setValue(args.value ?? "")}
                            />

                            {!field.state.meta.isValid && (
                                <div data-testid="last-name-error">
                                    {field.state.meta.errors.map((error) => error?.message).join(", ")}
                                </div>
                            )}
                        </div>
                    )}
                </Field>
                <Field name="profession" validators={{ onChange: z.string().nonempty("Profession is required") }}>
                    {(field) => (
                        <div>
                            <label>Profession:</label>
                            <DropDownListComponent
                                data-testid="profession-dropdown"
                                placeholder="Select profession"
                                floatLabelType="Auto"
                                dataSource={new DataManager(professions)}
                                fields={{ text: "label", value: "value" }}
                                value={field.state.value}
                                change={(args: ChangeEventArgs) => field.setValue(args.value as string)}
                            />

                            {!field.state.meta.isValid && (
                                <div data-testid="profession-error">
                                    {field.state.meta.errors.map((error) => error?.message).join(", ")}
                                </div>
                            )}
                        </div>
                    )}
                </Field>
                <Subscribe selector={(state) => state.canSubmit}>
                    {(canSubmit) => (
                        <ButtonComponent
                            type="submit"
                            data-testid="btn-submit"
                            content="Submit"
                            disabled={!canSubmit}
                            onClick={form.handleSubmit}
                        />
                    )}
                </Subscribe>
            </form>
        </div>
    );
}
