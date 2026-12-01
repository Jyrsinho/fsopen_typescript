import {HealthCheckEntry} from "../../types.ts";
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";

export function HealthCheckEntryInfo({entry}: { entry: HealthCheckEntry }) {
    return (
        <EntryBaseInfo entry={entry}>
            <p>{entry.healthCheckRating}</p>
        </EntryBaseInfo>
    );
}