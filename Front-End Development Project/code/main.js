let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountains3 = document.getElementById("mountains3");
let mountains4 = document.getElementById("mountains4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let ahmed = document.querySelector(".ahmed");
let logo = document.querySelector(".logo")

window.onscroll = function(){
    let value = scrollY;
    console.log(value)
    stars.style.left = value + "px";
    moon.style.top = value * 3 + "px";
    mountains3.style.top = value * 1.5 + "px";
    mountains4.style.top = value + "px";
    river.style.top = value + "px";
    boat.style.left = value + "px";
    boat.style.left = value * 3 + "px";
    ahmed.style.fontSize = value  + "px";
    if (scrollY >= 51){
        ahmed.style.fontSize = 51  + "px";
        ahmed.style.position = "fixed";
        if (scrollY >= 421){
            ahmed.style.display = "none"
        }
        else{
            ahmed.style.display = "block"
        }
        if (scrollY >= 161){
            document.querySelector(".main").style.background = "linear-gradient(#376281,#10001f)";
        }
        else{
            document.querySelector(".main").style.background = "linear-gradient(#200016,#10001f)";
        }
        if (scrollY >= 603){
            logo.style.display = "none"
        }
        else{
            logo.style.display = "block"
        }
        }
}