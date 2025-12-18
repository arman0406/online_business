function updatetimedate(){
    const now = new Date();
    const datetimeelement = document.getElementById("datetime").textContent = now.toLocaleString();

}

 updatetimedate();

 setInterval(updatetimedate, 1000); 
