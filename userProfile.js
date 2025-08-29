let userHobbies;
/*  array with data for one fictional user profile. Remember
to include all the elements (user name, age, subscription status, user’s location,
user’s hobbies)*/ 
let userProfile = [{userName : "Jyoti", Age : 27 ,  subsriptionStatus : true, userLocation : "StLouis", userHobbies: ["reading", "cooking"]}];


/* Task 2: Access and Log Profile Details. Use console.log() to access and display
the following:
● The user’s name.
● The second hobby from the hobbies array.
*/
console.log("The User Name is:" , userProfile[0].userName);
console.log("The second hobby is:" , userProfile[0].userHobbies[1]);

/* Task 3: Modify the Profile. Make the following updates:
● Update the user’s age to a new value.
● Add a new hobby to the hobbies array.
*/
userProfile[0].Age = 30 ; 
userProfile[0].userHobbies.push("traveling");

console.log("Updated User Profile:" , userProfile[0]);

