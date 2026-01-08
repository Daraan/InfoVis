"use strict";


function getTutorialInfo() {
    return {
        exerciseNum: 1,
    };
}


function draw(two) {
    //add part A title
    two.makeText("Results by Party in the Bundestag Election (2021-2017)", 0, 10, { size: 20, alignment: "left", family: "monospace", weight: "Bold" })
    //draw exercise part A
    drawTask4a(two);

    //add part B title
    two.makeText("Results by State in the Bundestag Election (2021)", 0, 400, { size: 20, alignment: "left", family: "monospace", weight: "Bold" })
    //draw exercise part B
    drawTask4b(two);
}

function drawTask4a(two) {

    // data for bar chart
    const barWidth = 40;
    const maxBarHeight = 400;

    let x = 50;
    let y = maxBarHeight / 2 + 50;


    const data = getData().a01Task4a;
    data.results.forEach(result => {

    // insert your code here
    
    });

}

function drawTask4b(two) {

    // data for stacked bars
    const stackedBarWidth = 250;
    const stackedBarHeight = 40;

    let x = 50;
    let y = 450

    const data = getData().a01Task4b;
    
    // insert your code here

}
