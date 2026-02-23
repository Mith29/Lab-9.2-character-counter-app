                                Character Counter App



 A simple React + TypeScript application that counts characters, words, and estimates reading time as the user types.



Features:

Counts total characters

Counts total words

Estimates reading time

Highlights word count in green if between 25–100 words

Built using reusable components



Components:

TextInput – Handles user input

StatsDisplay – Displays character count, word count, and reading time

CharacterCounter – Main component that manages state and calculations



Set up:
1. Install dependencies:

npm install

2. Run the development server:

npm run dev



Reflection Questions:

1.How did you handle state updates when the text changed?

I used the useState hook to store the text and updated it through an onChange handler whenever the user typed in the textarea.


2.What considerations did you make when calculating reading time?

I calculated reading time based on average reading speed (about 3 words per second) and converted it into minutes and seconds.


3.How did you ensure the UI remained responsive during rapid text input?

The calculations are simple and run quickly, so they don’t slow down the app. React updates the UI efficiently when the state changes.



4.What challenges did you face when implementing the statistics calculations?

Handling extra spaces and empty input was tricky at first, but I solved it using trim() and filter(Boolean) to count words correctly.