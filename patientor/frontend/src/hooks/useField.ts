import {ChangeEvent, useState} from "react";

interface UseFieldReturn {
    attributes: {
        type: string;
        value: string;
        onChange: (e: ChangeEvent<HTMLInputElement>) => void;
        name: string;
        label: string;
    },
    reset: () => void,
}

const useField = ( type: string, name: string): UseFieldReturn => {
    const [value, setValue] = useState<string>("");

    const onChange = (event: ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    };

    const reset = () => {
        setValue("");
    };

    return {
        attributes: {
                type,
                value,
                onChange: (e) => onChange(e),
                name,
                label: name
        },
        reset: reset
    };

};

export default useField;