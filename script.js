
var timeout;

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true,
});


function circlechaptakaro() {
    // define default scale value
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", function(dets){
        clearTimeout(timeout);
        
        xscale = gsap.utils.clamp(.8,1.2, dets.clientX - xprev); 
        yscale = gsap.utils.clamp(.8,1.2, dets.clientY - yprev);
        
        xprev= dets.clientX;
        yprev= dets.clientY;

        circleMousefollower(xscale, yscale);
        
        timeout = setTimeout(function(){
            document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${1}, ${1})`;
        }, 100);

    });
}





function circleMousefollower(xscale, yscale) {
    window.addEventListener("mousemove", function (dets){
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    });
}

circlechaptakaro();
circleMousefollower();













var cursor = document.querySelector("#cursor")
document.addEventListener("mousemove",function(dets){
    cursor.style.left = dets.x + 20 + "px"
    cursor.style.top = dets.y + 20 + "px"
})