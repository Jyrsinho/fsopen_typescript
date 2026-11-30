import {useEffect, useState} from 'react'
import type {DiaryEntry, NewDiaryEntry} from './../../backend/src/types.ts';
import {DiaryEntries} from "./components/DiaryEntries.tsx";
import DiaryForm from "./components/DiaryForm.tsx";
import diaryService from "./services/diaryService.ts";
import Notification from "./components/Notification.tsx";
import axios, {type AxiosError} from "axios";

function App() {
    const [entries, setEntries] = useState<DiaryEntry[]>([])
    const [errors, setErrors] = useState<AxiosError[]>([]);

    useEffect(() => {
        const getDiaries = async () => {
            try {
                const diaryEntries =  await diaryService.getAll()
                setEntries(diaryEntries)
            } catch (error) {
                console.log(error)
            }
        }
        
        getDiaries()
    }, [])

    const addEntry = async (newDiaryEntry: NewDiaryEntry) => {
        try {
            const addedDiaryEntry = await diaryService.addDiaryEntry(newDiaryEntry)
            setEntries(entries.concat(addedDiaryEntry))
        }
        catch (error) {
            console.error(error)
            if (axios.isAxiosError(error)) {
                console.log('Oli Axios Error')
                console.error(error)
                setErrors(error.response?.data.error)
            }
            console.log(error)
        }
    }

    return (
        <div>
            <Notification errors={errors}/>
            <DiaryForm addDiaryEntry={addEntry}/>
            <DiaryEntries entries={entries}/>
        </div>
    )
}

export default App
