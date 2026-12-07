import {TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";

interface CommonEntryFieldsProps {
    date: ReturnType<typeof useField>;
    description: ReturnType<typeof useField>;
    specialist: ReturnType<typeof useField>;
    diagnosisCodes: ReturnType<typeof useField>;
}

export function CommonEntryFields({
                                      date,
                                      description,
                                      specialist,
                                      diagnosisCodes
                                  }: CommonEntryFieldsProps) {
    return (
        <>
            <TextField {...date.attributes} />
            <TextField {...description.attributes} />
            <TextField {...specialist.attributes} />
            <TextField {...diagnosisCodes.attributes} />
        </>
    );
}