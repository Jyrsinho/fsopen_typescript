import {Entry} from "../../../types.ts";

interface EntryBaseInfoProps extends React.PropsWithChildren {
    entry: Entry;
}

export const EntryBaseInfo = (props: EntryBaseInfoProps) => {
    const {entry} = props;

    return (
            <div key={entry.id} style={{border: "1px solid black", margin: "1em"}}>
                <p>{entry.date }</p>
                {props.children}
                <p>{entry.description}</p>
                <p>{entry.specialist}</p>
            </div>
    );
};