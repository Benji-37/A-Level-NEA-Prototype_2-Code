const monthYearElement=document.getElementById('monthYear')
const datesElement=document.getElementById('dates')
const prevBtn=document.getElementById('prev')
const nextBtn=document.getElementById('next')

let currentDate=new Date();

const updateCalendar=()=>{
    const currentYear=currentDate.getFullYear();
    const currentMonth=currentDate.getMonth();
    const currentDay=currentDate.getDay();

    const firstDay=new Date(currentYear, currentMonth, 0)
    const lastDay=new Date(currentYear, currentMonth+1, 0)
    const totalDays=lastDay.getDate();
    const firstDay_Index=firstDay.getDay();
    const lastDay_Index=lastDay.getDay();

    const monthYear_String=currentDate.toLocaleString('default', {month: 'long', year: 'numeric'});
    monthYearElement.textContent=monthYear_String;

    let datesHTML='';

    for(let i=firstDay_Index; i>0; i--){
        const prevDate=new Date(currentYear, currentMonth, 0-i+1);
        datesHTML+=`<div class="date inactive">${prevDate.getDate()}</div>`;
    }
    for(let i=1; i<=totalDays; i++){
        const date=new Date(currentYear, currentMonth, i);
        const activeClass=date.toDateString()===new Date().toDateString() ? 'active':'';
        datesHTML+=`<div class="date ${activeClass}">${i}</div>`
    }
    for(let i=1; i<=7-lastDay_Index; i++){
        const nextDate=new Date(currentYear, currentMonth+1, i);
        datesHTML+=`<div class="date future">${nextDate.getDate()}</div>`;
    }
    datesElement.innerHTML=datesHTML;

}
prevBtn.addEventListener('click', ()=>{
    currentDate.setMonth(currentDate.getMonth()-1);
    updateCalendar();
})

nextBtn.addEventListener('click', ()=>{
    currentDate.setMonth(currentDate.getMonth()+1);
    updateCalendar();
})

updateCalendar();

function openTimeblock(){
    window.location.href="Timeblock.html"
}