import {Diagnosis} from "./types.ts";

export const findDiagnosisCodeDescription = (code: string, diagnoses: Diagnosis[]): string => {
    const diagnosis = diagnoses.find((diag) => diag.code === code);
    if (!diagnosis) {
        return 'unknow name';
    }
    return diagnosis?.name;
};

export const assertNever = (value: never): never => {
    console.log('Asserting Never');
    throw new Error(
        `Unhandled discriminated union member: ${JSON.stringify(value)}`
    );
};