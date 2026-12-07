import { createContext } from 'react';
import type { Diagnosis} from './types';

interface DiagnosesContextType {
    diagnoses: Diagnosis[];
    setDiagnoses: (diagnoses: Diagnosis[]) => void;
}

export const DiagnosesContext = createContext<DiagnosesContextType | null>(null);