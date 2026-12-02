import {useState} from "react";

interface UseFieldProps {
    type: string;
}

interface UseFieldReturn {
    attributes: {
        value: string;
        onChange: (value: string) => void;
    },
    reset: () => void,
}

const useField = (props: UseFieldProps): UseFieldReturn => {
    const [value, setValue] = useState<string>("");

    const onChange = (value: string) => {
        setValue(value);
    };

    const reset = () => {
        setValue("");
    };

    return {
        attributes: {
                type: props.type,
                value,
                onChange,
        },
        reset: reset
    };

};

export default useField;