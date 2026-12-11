import TextField from "@mui/material/TextField";
import useField from "../../../hooks/useField.ts";
import {EntryFormValues} from "../../../types.ts";
import {Button, Stack} from "@mui/material";
import * as React from "react";
import {CommonEntryFields} from "./CommonEntryFields.tsx";
import {useCommonEntryFields} from "../../../hooks/useCommonEntryFields.ts";

interface EntryFormProps {
    addEntry: (newEntry: EntryFormValues) => void;
}

export function HospitalEntryForm(props: EntryFormProps) {

    const {addEntry} = props;
    const {
        date,
        specialist,
        selectedDiagnosisCodes,
        updateDiagnosisCodes,
        resetFields: resetCommonFields,
        description
    } = useCommonEntryFields();
    const {attributes: dischargeDate, reset: dischargeDateReset} = useField('date', 'discharged');
    const {attributes: dischargeCriteria, reset: dischargeCriteriaReset} = useField('text', 'dischargeCriteria');


    const resetFields = () => {
        resetCommonFields();
        dischargeDateReset();
        dischargeCriteriaReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            type: 'Hospital',
            diagnosisCodes: selectedDiagnosisCodes,
            specialist: specialist.attributes.value,
            description: description.attributes.value,
            date: date.attributes.value,
            discharge: {
                criteria: dischargeCriteria.value,
                date: dischargeDate.value
            }
        });
        resetFields();
    };

    return (
        <form onSubmit={handleSubmit}>
            <legend>New Occupational Healthcare Entry</legend>
            <Stack direction={"column"}>
                <CommonEntryFields date={date} description={description} specialist={specialist}
                                   selectedDiagnosisCodes={selectedDiagnosisCodes}
                                   updateDiagnosisCodes={updateDiagnosisCodes}/>
                <TextField {...dischargeDate}/>
                <TextField {...dischargeCriteria} />
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}