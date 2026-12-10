import {Button, Stack, TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";
import { EntryFormValues } from "../../../types.ts";
import * as React from "react";
import {useCommonEntryFields} from "../../../hooks/useCommonEntryFields.ts";
import {CommonEntryFields} from "./CommonEntryFields.tsx";

interface EntryFormProps {
    addEntry: (newEntry : EntryFormValues) => void;
}

export function OccupationalHealthcareEntryForm(props: EntryFormProps) {
    const addEntry = props.addEntry;
    const {date, selectedDiagnosisCodes, updateDiagnosisCodes, description, specialist, resetFields: resetCommonFields}= useCommonEntryFields();
    const {attributes: employername, reset: resetEmployername} = useField('text', 'employername');
    const {attributes: startDate, reset: startDateReset} = useField('text', 'startDate');
    const {attributes: endDate, reset: endDateReset} = useField('text', 'endDate');

    const resetFields = () => {
        resetCommonFields();
        resetEmployername();
        startDateReset();
        endDateReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            type: 'OccupationalHealthcare',
            sickLeave: {endDate: endDate.value, startDate: startDate.value},
            diagnosisCodes: selectedDiagnosisCodes,
            specialist: specialist.attributes.value,
            employerName: employername.value,
            description: description.attributes.value,
            date: date.attributes.value

        });
        resetFields();
    };

    return (
        <form onSubmit={handleSubmit}>
            <legend>New Occupational Healthcare Entry</legend>
            <Stack direction={"column"}>
                <CommonEntryFields date={date}
                                   description={description}
                                   specialist={specialist}
                                   selectedDiagnosisCodes={selectedDiagnosisCodes}
                                   updateDiagnosisCodes={updateDiagnosisCodes} />
                <TextField {...employername}/>
                <TextField {...startDate}/>
                <TextField {...endDate}/>
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}