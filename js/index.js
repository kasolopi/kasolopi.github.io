let mainLocation = window.pageYOffset; //0

window.addEventListener("scroll", function(){
    let currentOffset = window.pageYOffset; //180
    if(mainLocation >= currentOffset){ // 200 > 180
        document.getElementsByTagName("nav")[0].style.top = "0px"
    }else{
        document.getElementsByTagName("nav")[0].style.top = "-120px"
    }
    mainLocation = currentOffset; //200
})

function Button0(){
    alert( "Todo lo que esté en tu cabeza puedes hacerlo realidad" )
};

function Button1(){
    alert( "Conocerte a ti misma hace la diferencia en tus relaciones con los demás" )
};

function Button2(){
    alert( "Mientras te conozcas, aprenderás a solucionar a tu manera y no juzgarte por lo que a los demás se les facilita y a ti no" )
};