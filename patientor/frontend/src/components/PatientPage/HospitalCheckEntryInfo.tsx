import {HospitalEntry} from "../../types.ts";
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";

export function HospitalCheckEntryInfo({entry}: { entry: HospitalEntry }) {
    return (
        <EntryBaseInfo entry={entry}>

        </EntryBaseInfo>
    );
}