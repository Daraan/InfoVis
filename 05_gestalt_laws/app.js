"use strict";



var slider = document.getElementById("myRange");
var output = document.getElementById("output");
// Display the default slider value with unit and trailing space
// Display the default slider value with unit and trailing space, using non-breaking space
output.innerHTML = slider.value + "&nbsp;ms break";

// Update the current slider value (each time you drag the slider handle)
const loopTime = 260;
var hideTime = parseInt(slider.value, 10);
slider.oninput = function() {
    output.innerHTML = this.value + "&nbsp;ms break";
    hideTime = this.value;
} 

function getTutorialInfo() {
    return {
        exerciseNum: 5,
        isAnimated: true
    };
}


function draw(two) {

    //draw plot frame and axis
    makeFrame(two);
    // Title is now handled in HTML, not drawn on canvas

    if (hideTime < 0 || hideTime > loopTime) {
        throw Error("Hidden Time is invalid.");
    }
    
    let t = getData().plots;
    let group1 = new Two.Group(drawScatterPlot(two, t.scatterplot_t1));
    let group2 = new Two.Group(drawScatterPlot(two, t.scatterplot_t2));
    two.add(group1);two.add(group2);
    group1.visible=false;
    group2.visible=false;
    
    //bind to update callback which will be called on every frame    
    two.bind('update',
        frameCount => {
           // return;
            //insert your code here
            frameCount = frameCount % loopTime;
            if (frameCount == 0) {
                group2.visible = false;
                group1.visible = true;
            } else if (frameCount==loopTime/2) {
                group1.visible=false;
                group2.visible=true;
                //scatterPlotDots=drawScatterPlot(two, t.scatterplot_t2);
            } else if (frameCount==loopTime/2-hideTime || frameCount ==loopTime-hideTime) {
                group1.visible=false;
                group2.visible=false;
                //hideScatterPlot(scatterPlotDots);
            }
        });
   //throw Error();
}


function drawScatterPlot(two, scatterPlotArray){
    
    let scatterPlotDots = [];
    scatterPlotArray.forEach(plot => {
        let circle = two.makeCircle(xScale(plot.xPos),
                                    yScale(plot.yPos), 3.75);
        circle.fill = plot.color;
        scatterPlotDots.push(circle);
    });
    return scatterPlotDots;
}



