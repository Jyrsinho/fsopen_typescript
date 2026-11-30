import {type NewDiaryEntry, Weather} from "../../../backend/src/types.ts"
import {Visibility} from "../../../backend/src/types.ts";
import {useState} from "react";
import * as React from "react";

type DiaryFormProps = {
    addDiaryEntry: (newDiary: NewDiaryEntry) => void;
}

export function DiaryForm({addDiaryEntry}: DiaryFormProps) {
    const today = new Date();
    const dateString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const [comment, setComment] = useState<string>("");
    const [date, setDate] = useState<string>(dateString);
    const [selectedVisibility, setSelectedVisibility] = useState<Visibility>(Visibility.Good);
    const [selectedWeather, setSelectedWeather] = useState<Weather>(Weather.Sunny)


    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault()
        addDiaryEntry({
            comment,
            date,
            visibility: selectedVisibility,
            weather: selectedWeather
        })

        setSelectedVisibility(Visibility.Good)
        setSelectedWeather(Weather.Sunny)
        setDate(dateString)
        setComment('')
    }

    return (
        <form style={{display: "flex", flexDirection: "column"}} onSubmit={(e) => handleSubmit(e)}>
            <legend>add diary entry:</legend>
            <label>comment:
                <input onChange={(e) => setComment(e.target.value)}
                       value={comment}
                       type={"textfield"}
                       name={"comment"}/>
            </label>
            <label>date:
                <input type={"date"} value={String(date)} onChange={(e) => setDate(e.target.value)}/>
            </label>
            <fieldset>
                <legend>Select weather:</legend>
                {Object.entries(Weather).map(([key, value]) => {
                    return (
                        <div style={{display: "flex", flexDirection: "row"}} key={key}>
                            <input type={"radio"}
                                   id={key}
                                   name={'weatherRadio'}
                                   value={selectedWeather}
                                   checked={value === selectedWeather}
                                   onChange={() => setSelectedWeather(value)}/>
                            <label htmlFor={value}>{value}</label>
                        </div>
                    )
                })}
            </fieldset>
            <fieldset>
                <legend>Select Visibility:</legend>
                {Object.entries(Visibility).map(([key, value]) => {
                    return (
                        <div style={{display: "flex", flexDirection: "row"}} key={key}>
                            <input type={"radio"}
                                   id={key}
                                   name={'visibilityRadio'}
                                   value={selectedVisibility}
                                   checked={value === selectedVisibility}
                                   onChange={() => setSelectedVisibility(value)}/>
                            <label htmlFor={value}>{value}</label>
                        </div>
                    )
                })}
            </fieldset>
            <button type="submit">submit</button>
        </form>
    )
}

export default DiaryForm;