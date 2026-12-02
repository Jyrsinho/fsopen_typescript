import useField

export function EntryForm() {
    const dateField = useField('text');

    return (
        <form>
            <h3>New HealtCheck Entry</h3>
        </form>
    );
}