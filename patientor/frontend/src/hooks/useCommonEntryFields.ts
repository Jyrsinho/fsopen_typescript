import useField from "./useField.ts";
import {useState} from "react";
import {SelectChangeEvent} from "@mui/material";

function isString(value: unknown): value is string {
    return typeof value === "string" ;
}

function isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) &&
        value.every(isString);
}

function parseDiagnosisCodes(value: unknown) {
    if (!value || !isStringArray(value)) {
        throw new Error('Invalid diagnosis codes');
    }
    return value;
}

export function useCommonEntryFields() {
    const date = useField('date', 'Date');
    const description = useField('text', 'Description');
    const specialist = useField('text', 'Specialist');
    const [selectedDiagnosisCodes, setSelectedDiagnosisCodes] = useState<string[]>([]);

    const resetFields = () => {
        date.reset();
        description.reset();
        specialist.reset();
        setSelectedDiagnosisCodes([]);
    };

    const updateDiagnosisCodes = (e: SelectChangeEvent<string[]>) => {
        const diagnosisCodes: string[] = parseDiagnosisCodes(e.target.value);
        setSelectedDiagnosisCodes(diagnosisCodes );
    };


    return {
        date,
        description,
        specialist,
        selectedDiagnosisCodes,
        updateDiagnosisCodes,
        resetFields,
    };
}