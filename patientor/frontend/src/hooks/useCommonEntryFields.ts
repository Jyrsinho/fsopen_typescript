import useField from "./useField.ts";

export function useCommonEntryFields() {
    const date = useField('date', 'date');
    const description = useField('text', 'description');
    const specialist = useField('text', 'specialist');
    const diagnosisCodes = useField('text', 'diagnosisCodes');

    const resetFields = () => {
        date.reset();
        description.reset();
        specialist.reset();
        diagnosisCodes.reset();
    };

    return {
        date,
        description,
        specialist,
        diagnosisCodes,
        resetFields,
    };
}