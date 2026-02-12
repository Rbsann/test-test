
Next.js Coding Challenge - Battle of Monsters
FSL Version: V1.0.0
Introduction
Welcome to our coding challenge! This challenge has been designed to test your coding skills and problem-solving abilities. This challenge is a great way to push yourself and learn new things. The challenge will test your technology stack skills and your ability to solve problems. Good luck, and have fun!
Guidelines
You will create a screen recording video of yourself completing the challenge, then send us a link to the file via Google Drive. A few things to consider:
The recording must capture the entire coding challenge and not exceed 60 minutes. While there is some flexibility to go beyond this limit, any additional time over 60 minutes will result in penalties and may affect your application.
To create the video, you can use screen recording software like Loom, QuickTime, or something similar.


As you complete the challenge, please explain what you are doing. Walk us through your thinking, explain your decisions, etc.
You cannot search for information from websites like Stackoverflow, blogs, forums, or similar; however, you can use the official documentation website of the technology.


You MUST NOT edit your video, stop it and continue later, copy contents from hidden screens, or do anything that could be considered cheating.
The recording must be done in one take without pauses or editing. You MUST NOT stop or interrupt the recording at any point; if you do, you will be disqualified.
You should start the recording after completing the project's environment setup.
You should record your entire screen so we can validate your implementation correctly. Also, your computer clock should be visible throughout the video.
Here is a short clip from a recent coding challenge as an example of what your recording should look like (Example Video). It is from a React challenge, but it is the same for any challenge.

Please upload the video file to Google Drive and share an open link with us (we support .mp4, files smaller/with less than 4 GB).

During the video recording run the generateZip script to create the zip file and the checksum id.
AI Tools Usage in the Coding Challenge
To qualify for an AI badge and demonstrate your ability to integrate modern AI tools into your problem-solving process, please adhere to the following guidelines:

AI Section Usage: AI tools can be used ONLY on the Test files of the challenge.
Review and Refine: Always review and adjust any AI-generated suggestions to ensure they fully meet the challenge requirements.
 Integrate Thoughtfully: Incorporate AI feedback into your work process—do not rely solely on initial outputs.

Explain the AI Usage: Clearly explain how AI tools influenced your development process during your video recording.
You MUST follow all the instructions above to earn the AI Badge.
The AI tools available for use during the challenge include those listed below (this list is not exhaustive—you may use similar tools as needed):
Advanced Autocomplete Tools: GitHub Copilot, Cursor, Tabnine, Zed, etc.
AI Agents: Aider, Cursor, Windsurf, etc.
AI Chatbots: ChatGPT, Claude, etc.

⚠️ IMPORTANT
Failure to strictly follow these AI tool usage guidelines may result in one of the following:
Rejection of your submission
Immediate disqualification from the challenge
Technologies
This project is built using the Next.js ecosystem libraries; it is good you know the following items to have a good performance:

Typescript
React
Redux
Material UI
Next.js
Prisma
Jest
React Testing Library

The Coding Challenge - Backend
The app is a battle of monsters, where we have many different monsters with different stats like attack and defense, for example, and we can let them fight each other.
Goals
Implement missing functionalities: endpoints to list all monsters and start a battle.
Work on tests marked with TODO.
Ensure the code style check script passes.
Important Considerations
Do NOT modify already created tests. If the code is implemented correctly, these tests should pass without modifications.
You will face some issues in making the app run, this is part of the challenge, and we expect that you can fix them.

Battle Algorithm
For calculating the battle algorithm,  take into account the flow below:
The monster with the highest speed makes the first attack, if both speeds are equal, the monster with the higher attack goes first.
For calculating the damage, subtract the defense from the attack (attack - defense); the difference is the damage; if the attack is equal to or lower than the defense, the damage is 1.

Subtract the damage from the HP (HP = HP - damage).
Monsters will battle in turns until one wins; all turns should be calculated in the same request; for that reason, the battle endpoint should return winner data in just one call.
c
Who wins the battle is the monster who subtracted the enemy’s HP to zero.
Project Setup
Numerical list of all the steps to follow to run the application
Clone repository on your terminal
{GITHUB-TOKEN}:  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
git clone https://{GITHUB-TOKEN}@github.com/fullstacklabs/assessment-cc-next-sr-01.git --branch v1.0.0
​
Please refrain from using a GUI tool to clone the provided link. Also, ensure not to remove the token from the URL as doing so will prompt git to request a password, and you will not have it.
Use nvm to install and use the Node version on the API project
nvm install x.x.x nvm use x.x.x
​
Copy .env.example to .env
cp .env.example .env
​
Install packages
npm install
​
PostgreSQL database setup
docker-compose -f docker-postgres.yaml up -d
​
Database migrations
npx prisma migrate dev
​
7. Run seeds
npm run seed
​
Project Usage
Run the app
npm run dev
​
Run the tests
npm run test
​
Acceptance Criteria
All monster endpoints were implemented and working correctly.
All battle endpoints were implemented and working correctly.
Failing old tests should pass.
All TODO tests were implemented successfully.
Test code coverage should be at least 80%, and you must run it and show it to us during the recording.
The code style check script must pass on completion of the challenge without any modifications to the config.
The Coding Challenge - Fronted
The current application displays a list of monsters. We only have the feature of selecting the player's monsters; your job is to implement the missing functionalities.
Goals
Create the monster's card component to visualize the monster's strengths and weaknesses correctly.
Implement the logic to get the computer's monster which should be randomly selected after the player's monster is selected, not allowing it to be the same one as the player; remember that you will select the player's monster by clicking on it.
Once both monsters are selected, the user can “Start Battle," and you must implement the service request and display the battle result correctly.
Important Considerations
It is not necessary to create a responsive application for different devices; you can focus only on the web version.
Design
The Battle of Monster app design you need to follow can be found on Figma, to see detailed dimensions and CSS properties you need to:
Login or create a Figma account.
Import the attached .fig file to your Figma account. You can find instructions to do so here.
Battle of Monsters - Front-End
On the right side, use the Design Panel to see all the details of the component.
“Inspect panel” will just show up if you are logged in; that’s why you need to log in or create an account in Figma.

Generation of the checksum
After compressing the project from the ZIP file location, open a CLI in your operative system and run the below command:
On Windows: certUtil -hashfile <challengeFolder> SHA256 On Mac: shasum -a 256 <challengeFolder> On Linux: sha256sum <challengeFolder>
​
Example
shasum -a 256 assessment-cc-node-sr-01.zip
Acceptance Criteria
Implementation matches the design.
The computer monster is randomly selected after selecting the player monster.
The winner's message should be presented after the battle.
Tests pass, and coverage has been added to cover the changes and new implementations.
