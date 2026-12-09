import {useState} from "react";

type FieldChangeEvent = {
    target: {
        value: string;
    };
};

interface UseFieldReturn {
    attributes: {
        type: string;
        value: string;
        onChange: (e : FieldChangeEvent ) => void;
        name: string;
        label: string;
    },
    reset: () => void,
}

const useField = ( type: string, name: string): UseFieldReturn => {
    const [value, setValue] = useState<string>("");

    const onChange = (event: FieldChangeEvent) => {
        setValue(event.target.value);
    };

    const reset = () => {
        setValue("");
    };

    return {
        attributes: {
                type,
                value,
                onChange: (e ) => onChange(e),
                name,
                label: name
        },
        reset: reset
    };

};

export default useField;