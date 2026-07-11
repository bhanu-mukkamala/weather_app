// first thing i want to do for the weather app is select the elements  
const temperature = document.querySelector(".temp");
const city= document.querySelector(".city");
const time= document.querySelector(".localtime");
const weatherLogo= document.querySelector(".weather_condition img");
const weather_condition = document.querySelector(".weather_condition span")
const form = document.querySelector("#searchForm");
const formInputVal = document.querySelector("#searchInput");

// first let me write the code for fetching the waeather data
const api_key="0cbde399c0964b8888f114553261006";
function timeFormat(timeAndDate){
  const [date,time] = timeAndDate.split(" ");
  const dayIndex= new Date(date).getDay();
  const weekDays=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
  return `${weekDays[dayIndex]},${time}`
}

function updateDom(data){
  const {name,localtime}=data.location;// obj destructuring
  const {temp_c, }=data.current;
  const {text,icon}=data.current.condition;
  city.textContent= name;
  temperature.textContent= temp_c;
  time.textContent=timeFormat(localtime);
  weatherLogo.src=`https:${icon}`;
  weather_condition.textContent=text;

}

async function fetchWeatherData(city){
 try{
   const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=0cbde399c0964b8888f114553261006&q=London&aqi=no`)
    if(!response.ok){
      throw new Error("Invalid city name");
    }
    const body = await response.json();
    updateDom(body);
 }catch(error){
  alert("Enter a valid city name")
 }

}

// attach an event listner to the form and capture the value typed by the user
form.addEventListener("submit",function(e){
  e.preventDefault();
  const userValCity= formInputVal.value.trim();
  fetchWeatherData(userValCity);
  userValCity.value="";
})

