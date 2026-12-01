import {Entry} from "../../types.ts";

interface EntryBaseInfoProps extends React.PropsWithChildren {
    entry: Entry;
}

export const EntryBaseInfo = (props: EntryBaseInfoProps) => {
    const {entry} = props;
    return (
        <>
            <EntryBaseInfo entry={entry}>
                <div key={entry.id} style={{border: "1px solid black", margin: "1em"}}>
                    {props.children}
                    <p>{entry.description}</p>
                    <p>{entry.specialist}</p>
                </div>
            </EntryBaseInfo>
        </>
    );
};