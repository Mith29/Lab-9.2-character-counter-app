import type { CharacterCounterProps } from "../types";
import TextInput from "../TextInput/TextInput";
import { useState } from "react";
import StatsDisplay from "../StatsDisplay/StatsDisplay";

function CharacterCounter({
  minWords,
  maxWords,
  targetReadingTime,
}: CharacterCounterProps) {
  const [text, setText] = useState("");
  const handleChange = (event: string) => {
    setText(event);
  };
 //filter(Boolean) removes falsy values like: ""  null  undefined
  let words = text.trim().split(/\s+/).filter(Boolean);
let wordCount = words.length;
let totalSeconds = Math.ceil(wordCount / 3);
let minutes = Math.floor(totalSeconds / 60);
let seconds = totalSeconds % 60;
let stats = {
  characterCount: text.length,
  wordCount: wordCount,
  readingTime: `${minutes} : ${seconds}sec`
};
  return (
    <div className="common-align">
      <TextInput onTextChange={handleChange} />
      <StatsDisplay stats={stats} showReadingTime={true}/>
      <p >
        Min: {minWords} | Max: {maxWords} | Target Reading Time: {targetReadingTime}
      </p>
      
    </div>
  );
}
export default CharacterCounter;