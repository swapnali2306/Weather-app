function getData(){
    let city =document.getElementById("city").value;
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f5f7fd40feb90f3028b11450734f24da&units=imperial`
    fetch(url)
    .then(function(res){
        return res.json();
    })
    .then(function(res){
        append(res);
        console.log(res)
    })
    .catch(function (err){
        console.log(err)
    });
 }


 function getDataLocation (lat,lon){
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=57&lon=-2.15&appid=f5f7fd40feb90f3028b11450734f24da&units=imperial`
    fetch(url)
    .then(function(res){
        return res.json();

    })
    .then(function(res){
        append(res);
        console.log(res)
    })
    .catch(function(err){
        console.log(err)
    })

 }


 function append(data){
    let container= document.getElementById("container")
    let map = document.getElementById('gmap_canvas')
    container.innerHTML= null;
    let city = document.createElement("h3");
    city.innerText= `City:${data.name}`
    let min = document.createElement("p");
    min.innerText= `Min-temp:${Math.floor(data.main.temp_min-273)}` +"\xB0C.";

    let max= document.createElement("p");
    max.innerText= `Max-temp:${Math.floor(data.main.temp_max-273)}`+"C";

    let current = document.createElement("p");
    current.innerText= `current temp:${Math.floor(data.main.temp-273)}`+"C";

    let humidity = document.createElement("p");
    humidity.innerText= `Humidity:${data.main.humidity}`



    container.append(city,min,max,current,humidity);
    map.src=`https://maps.google.com/maps?q=${data.name}&t=&z=13&ie=UTF8&iwloc=&output=embed`
 }

  //src="https://maps.google.com/maps?q=nagpur&t=&z=13&ie=UTF8&iwloc=&output=embed"


  function getWeather(){
    navigator.geolocation.getCurrentPosition(success,error);

    function success(position){
        let  crd = position.coords;
        console.log("your current position is :");
        console.log(`Latitude:${crd.latitude}`);
        console.log(`longitude: ${crd.longitude}`);
        console.log(`More or less ${crd.accuracy}meters.`)
        getDataLocation(crd.latitude,crd.longitude);

    }
    function error(err){
        alert("Location access denied or unavailable.");
        console.log(err);

    }

  }

  //https://api.openweathermap.org/data/2.5/weather?lat=57&lon=-2.15&appid=f5f7fd40feb90f3028b11450734f24da&units=imperia