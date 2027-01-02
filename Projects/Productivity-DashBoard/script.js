function openFeaturs(){
      var allElems = document.querySelectorAll('.elem');
var fullElemPage = document.querySelectorAll('.fullElem')
var fullElemPageBackBtn = document.querySelectorAll('.fullElem .back')
allElems.forEach(function (elem) {
    elem.addEventListener('click', function () {
      //   console.log(elem.id);
// console.log(document.querySelectorAll('.fullElem')[elem.id]);
fullElemPage[elem.id].style.display ='block';
    });
});
fullElemPageBackBtn.forEach(function(back){
back.addEventListener('click' , function(){
fullElemPage[back.id].style.display ='none';
})
});
}
openFeaturs();
function todoList(){
      var currentTask = []
if(localStorage.getItem('currentTask')){
      currentTask = JSON.parse(localStorage.getItem('currentTask'))
}
else{
      console.log('task list is empty')
}
function renderTask(){
      let allTask = document.querySelector('.allTask')
let sum = ''
currentTask.forEach(function(elem , idx){
sum +=`<div class="task">
      <h5>${elem.task} <span class = ${elem.imp}>imp</span></h5>
      <button id=${idx}>Mark as Completed</button>
</div>`
})
allTask.innerHTML = sum;
 localStorage.setItem('currentTask' ,JSON.stringify(currentTask))
 document.querySelectorAll('.task button').forEach(function(btn){
btn.addEventListener('click' , function(){
currentTask.splice(btn.id , 1)
renderTask()

})
})
}
renderTask()
let form = document.querySelector('.addTask form ')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailsInput = document.querySelector('.addTask form textarea')
let taskCheckbox = document.querySelector('.addTask form #check')
form.addEventListener('submit' , function(e){
      e.preventDefault()
      currentTask.push({
          
      task:taskInput.value, 
      details:taskDetailsInput.value, 
      imp:taskCheckbox.checked})
renderTask()
taskInput.value = ''
taskDetailsInput.value = ''
taskCheckbox.checked = false;
})
}
todoList()
function dailyPlanner(){
      var dayPlanData =JSON.parse(localStorage.getItem('dayPlanData'))||{}
var dayPlanner = document.querySelector('.day-planner')
var hours = Array.from({length:18},(elem ,idx)=>`${6+idx} :00 - ${7+idx}:00 `
)

var wholeDaySum = ''
hours.forEach(function(elem , idx){
wholeDaySum = wholeDaySum + ` <div class="day-planner-time">
            <p>${elem}</p>
            <input id="${idx}" type="text" placeholder="...">
      </div>`
})

dayPlanner.innerHTML = wholeDaySum
var dayPlannerInput = document.querySelectorAll('.day-planner input')
dayPlannerInput.forEach(function(elem){
      //this is add by copilot
      elem.value = dayPlanData[elem.id] || ''
      elem.addEventListener('input' , function(){
dayPlanData[elem.id] = elem.value
localStorage.setItem('dayPlanData' , JSON.stringify(dayPlanData))

      })
})
}
dailyPlanner()
function dailyGoals() {
      const goalCheckboxes = document.querySelectorAll('.daily-goal-check input[data-goal]')
      const progressBars = document.querySelectorAll('[data-goal-progress]')
      const progressButtons = document.querySelectorAll('.daily-goals-progress-controls button')
      const completedCount = document.querySelector('.daily-goals-completed')
      const progressMessage = document.querySelector('.daily-goals-message')
      const today = new Date()
      const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
      const storageKey = `dailyGoals-${dateKey}`
      const savedGoals = JSON.parse(localStorage.getItem(storageKey) || '{}')
      const goalProgress = {}

      goalCheckboxes.forEach(function (checkbox) {
            const savedProgress = savedGoals[checkbox.dataset.goal]
            goalProgress[checkbox.dataset.goal] = typeof savedProgress === 'number'
                  ? Math.max(0, Math.min(100, savedProgress))
                  : savedProgress ? 100 : 0
            checkbox.checked = goalProgress[checkbox.dataset.goal] === 100
            checkbox.addEventListener('change', function () {
                  goalProgress[checkbox.dataset.goal] = checkbox.checked ? 100 : 0
                  updateProgress()
            })
      })

      progressButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                  const goalId = button.dataset.goal
                  const change = button.dataset.goalAction === 'increase' ? 10 : -10
                  goalProgress[goalId] = Math.max(0, Math.min(100, goalProgress[goalId] + change))
                  updateProgress()
            })
      })

      function updateProgress() {
            goalCheckboxes.forEach(function (checkbox) {
                  const percentage = goalProgress[checkbox.dataset.goal]
                  checkbox.checked = percentage === 100
                  savedGoals[checkbox.dataset.goal] = percentage
            })

            progressBars.forEach(function (bar) {
                  const percentage = goalProgress[bar.dataset.goalProgress] || 0
                  bar.style.height = `${percentage}%`
                  bar.querySelector('b').textContent = `${percentage}%`
            })

            const completed = Array.from(goalCheckboxes).filter(function (checkbox) {
                  return goalProgress[checkbox.dataset.goal] === 100
            }).length
            const overallProgress = goalCheckboxes.length
                  ? Math.round(Array.from(goalCheckboxes).reduce(function (total, checkbox) {
                        return total + goalProgress[checkbox.dataset.goal]
                  }, 0) / goalCheckboxes.length)
                  : 0

            completedCount.textContent = completed
            progressMessage.textContent = completed === goalCheckboxes.length
                  ? 'All goals completed. Great work!'
                  : `Overall progress: ${overallProgress}%. Keep going!`
            localStorage.setItem(storageKey, JSON.stringify(savedGoals))
      }

      updateProgress()
}
dailyGoals()
// let abc = fetch('https://api.quotable.io/random')
function motivationalQuote(){
      var motivationQuoteContent = document.querySelector('.motivation-2 h1')
var motivationAuthor = document.querySelector('.motivation-3 h2')
async function fetchQuote(){
      let respones = await fetch('https://dummyjson.com/quotes/random')
      let data = await respones.json()
      motivationQuoteContent.innerHTML = data.quote
      motivationAuthor.innerHTML = '~ ' + data.author
}
fetchQuote()
}
motivationalQuote()
function pomoDoro(){
      let timer = document.querySelector('.pomo-timer h1')
let timerInterval = null;
let totalSeconds = 25*60; 
var startbtn = document.querySelector('.pomo-timer .start-timer')
var pausebtn = document.querySelector('.pomo-timer .pause-timer')
var resetbtn = document.querySelector('.pomo-timer .reset-timer')
var session = document.querySelector('.pomodoro-fullpage .session')
var isWorkSession = true
function updateTimer(){
let minutes = Math.floor(totalSeconds/60)
let seconds = totalSeconds%60
timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2','0')}`
}
// setInterval(()=>{
//   totalSeconds--
// updateTimer()
// },1000)
function startTimer(){
       clearInterval(timerInterval)
       if(isWorkSession){
            session.innerHTML = 'Work Session'
                  session.style.backgroundcolor = 'blue'
            totalSeconds = 25*60
             timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
            totalSeconds--;
        
        } else {
            isWorkSession = false
            clearInterval(timerInterval);
            timer.innerHTML = '05:00'
        }
           updateTimer();
    }, 1);
       }
       else{
             session.innerHTML = 'Break'
            session.style.backgroundcolor = 'green'
            totalSeconds = 5*60
             timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
            totalSeconds--;

        } else {
            isWorkSession = true
            clearInterval(timerInterval);
            timer.innerHTML = '25:00'
        }
              updateTimer();
    }, 1);
       }

}
function pauseTimer(){
      clearInterval(timerInterval)
}
function resetTimer(){
      clearInterval(timerInterval)
      totalSeconds = 25*60
      updateTimer()
}
startbtn.addEventListener('click', startTimer)
pausebtn.addEventListener('click', pauseTimer)
resetbtn.addEventListener('click', resetTimer)
}
pomoDoro();


function weatherFunctionality() {
    const apiKey = 'YOUR_API_KEY';
    const city = 'Bhopal';

    const header2Temp = document.querySelector('.header2 h2');
    const header2Condition = document.querySelector('.header2 h4');
    const precipitation = document.querySelector('.header2 .precipitation');
    const humidity = document.querySelector('.header2 .humidity');
    const wind = document.querySelector('.header2 .wind');

    async function weatherAPICall() {
        try {
            const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            header2Temp.textContent = `${data.current.temp_c}°C`;
            header2Condition.textContent = data.current.condition.text;
            wind.textContent = `Wind: ${data.current.wind_kph} km/h`;
            humidity.textContent = `Humidity: ${data.current.humidity}%`;
            precipitation.textContent = `Heat Index: ${data.current.heatindex_c}°C`;

        } catch (error) {
            console.error('Weather API Error:', error);
        }
    }

    weatherAPICall();
}


function timeDate() {

    const header1Date = document.querySelector('.header1 h2');
    const header1Time = document.querySelector('.header1 h4');

    const totalDaysOfWeek = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday'
    ];

    const monthNames = [
        'January', 'February', 'March', 'April',
        'May', 'June', 'July', 'August',
        'September', 'October', 'November', 'December'
    ];

    const date = new Date();

    const dayOfWeek = totalDaysOfWeek[date.getDay()];
    let hours = date.getHours();

    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    const tarik = date.getDate();
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    header1Date.textContent = `${tarik} ${month}, ${year}`;

    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12;

    header1Time.textContent =
        `${dayOfWeek}, ${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
}


// Function Calls
weatherFunctionality();

timeDate();

setInterval(() => {
    timeDate();
}, 1000);
function changeTheme() {

    var theme = document.querySelector('.theme')
    var rootElement = document.documentElement

    var flag = 0
    theme.addEventListener('click', function () {

        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#222831')
            rootElement.style.setProperty('--tri1', '#948979')
            rootElement.style.setProperty('--tri2', '#393E46')
            flag = 1
        } else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#F1EFEC')
            rootElement.style.setProperty('--sec', '#030303')
            rootElement.style.setProperty('--tri1', '#D4C9BE')
            rootElement.style.setProperty('--tri2', '#123458')
            flag = 2
        } else if (flag == 2) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#381c0a')
            rootElement.style.setProperty('--tri1', '#FEBA17')
            rootElement.style.setProperty('--tri2', '#74512D')
            flag = 0
        }

    })


}

changeTheme()

