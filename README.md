# Module-5-Final-Project
The Assignment Tracker is a web application made to help its users organize and manage their school assignments. users are able to create assignments, set due dates for them and also search for assignments that already exists and edit assignment information, and remove assignments.

Assignment Tracker is divided into two main sides, a frontend and a backend. the front end is what the user sees and what they interact with while the backend sees the user's requests and stores assignment information. this allows us to separate the load of each side and manage them and expand them.

the front end was developed using React, JavaScript, HTML, and CSS. React was used because its a component based structure and since its broken up and different parts of the application operate independently. we have components such as AssignmentForm, AssignmentForm, and AssignmentDetail all each handle specific parts of the application. We used the React router to navigate between these three files without having the user completely refresh the website and ruin their experience.

The backend uses Node.js and express to handle the HTTP request and the API endpoints. the endpoints help create, retrieve, update, and delete assignments through normal HTTP methods like POST, GET, PUT, and DELETE.
SQLite was used for our database because it stores the users data in the local database file. this makes it easier for us so we dont have to make an entire separate database server. Asssignment tracker uses SQL commands to retieve and modify any assignments inside it.

Vite is used as the frontend building tool, it also includes methods to send API requests to our backend.

security was thought of when the original creators designed the application. the backend validates assignment names and due dates before theyre inputted into the database so they're no errors. meaning it checks that the names arent empty and dates follow the year-month-day format and its a valid date on the calendar.

another concern was users taking advantage of SQL queries, so instead of letting users input exactly what they typed the application uses placeholders for the values to prevent SQL injection attacks.

the server also includes error handling for invalid JSON requests and unavailable routes, but the current state of the application does not have user authentication or encryption, adding these in the future would be important for the use of multiple users in a large network once accessible by the public.

Testing was important to implement because you need to ensure that the application behaves correctly and is always reliable. Assignment Tracker uses API tests uses Vitest and Supertest.

these tests check whether the application retrieves assignments, creates new assignments, rejects any incomplete submissions and returns the correct error messages whenever an assignment cant be found. 
additional manual testing would cover editing and deleting assignments maybe by assignment name, submitting empty forms and maybe invalid dates.

testing the frontend and backend together is also really important to verify that information entered through the interface is correctly saved in the SQLite database and still displays after.

to run the application it requries Node.js since it uses the bulit in sqllite module.

to install these steps are needed:

Extract the project files and open the project directory.

Open a terminal in the server directory and run npm install.

Start the backend using npm start

Open a second terminal in the client directory and run npm install

Start the frontend using npm run dev.

Open the local Vite address in a web browser.

now the website is allowed for use

The Vite proxy forwards requests beginning with /api to the backend running on port 3000.

One major design choice was using SQLite instead of a larger database since with the smaller database we didnt need to use much time setting it up but if it was a full project it would be extremely ineffective for multiple user 

another trade off was separating the frontend and the backend, this did require use to do extra work since we had to allow them to communicate through API requests it, creates more organized structure and makes it easier for the future

when designing Assignment Tracker we wanted to make sure that the core assignment creation and editing features were made instead of complex forms of creation which kept the user interface simple and straight forward.

developing this tracker allowed us to understand full stack development and understand how these different types of technologies communicate with eachother. one lesson we did learn was how React interacts with backend API endpoints and how information actually travels from user input to the database.

the project also demonstrated the importance of input validation, database management, and error handling. allowing multiple parts of a program to carry the load rather than just having major files carry the brunt of it. allowed the code be easier to read and easier to manage and mantain especially after the swap. 

Overall, the Assignment Tracker allowed use to have hands on experience in building a full stack application and made a foundation for future improvements, like user accounts, assignment categories, reminders, and additional organizing features 
