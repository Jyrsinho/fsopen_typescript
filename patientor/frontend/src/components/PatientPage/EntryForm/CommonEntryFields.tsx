import {InputLabel, MenuItem, Select, SelectChangeEvent, TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";
import {Diagnosis}  from "../../../types.ts";
import * as React from "react";
import {useEffect} from "react";
import diagnosisServices from './../../../services/diagnosis.ts';

interface CommonEntryFieldsProps {
    date: ReturnType<typeof useField>;
    description: ReturnType<typeof useField>;
    specialist: ReturnType<typeof useField>;
    updateDiagnosisCodes: (e: SelectChangeEvent<string[]> ) => void;
    selectedDiagnosisCodes: string[];
}

export function CommonEntryFields({
                                      date,
                                      description,
                                      specialist,
                                      updateDiagnosisCodes,
                                      selectedDiagnosisCodes,
                                  }: CommonEntryFieldsProps) {

    const [diagnoses, setDiagnoses] = React.useState<Diagnosis[]>([]);

    useEffect(() => {
        const fetchDiagnoses = async () => {
            const diagnoses = await diagnosisServices.getAll();
            setDiagnoses(diagnoses);
        };
        void fetchDiagnoses();
    }, []);

    return (
        <>
            <TextField {...date.attributes} />
            <TextField {...description.attributes} />
            <TextField {...specialist.attributes} />
            <InputLabel id="diagnosisCodes-select-label">diagnosis codes</InputLabel>
            <Select<string[]> multiple={true}
                    labelId="diagnosisCodes-select-label"
                    id="diagnosisCodes-select"
                    onChange={(e) => updateDiagnosisCodes(e)}
                    value={selectedDiagnosisCodes}
            >
                {diagnoses.map((diagnosis) => {
                    return <MenuItem value={diagnosis.code}>{diagnosis.code}- {diagnosis.name}</MenuItem>;
                })}
            </Select>
        </>
    );
}