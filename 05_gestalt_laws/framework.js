"use strict";

let metaInfo;

function initPage() {
    //populate page with requi#d7191c elements, e.g., header for title and drawing area

    const main = document.getElementById("main");

    metaInfo = getTutorialInfo(); //should be provided in app.js
    if (!metaInfo)
        metaInfo = { groupNames: "ERROR", exerciseNum: "ERROR" };


    const mainTitle = document.createElement("h1");
    mainTitle.style.fontFamily = "sans-serif";
    mainTitle.style.margin = "1rem auto";
    mainTitle.style.textAlign = "center";
    // mainTitle.textContent = "InfoVis Example " + metaInfo.exerciseNum;
    main.appendChild(mainTitle);

    // document.title = "InfoVis Example " + metaInfo.exerciseNum;


    const groupBlock = document.createElement("h2");
    groupBlock.style.fontFamily = "sans-serif";
    groupBlock.style.margin = "1rem auto";
    groupBlock.style.textAlign = "center";
    groupBlock.style.color = "gray";
    groupBlock.textContent = metaInfo.groupNames;
    main.appendChild(groupBlock);

    const drawingArea = document.createElement("div");
    drawingArea.id = "mainCanvas";
    drawingArea.style.width = "900px";
    drawingArea.style.height = "600px";
    drawingArea.style.margin = "2rem auto 1rem auto";
    main.appendChild(drawingArea);

    return drawingArea;
}

function start() {
    if (document.getElementById("mainCanvas"))
        return; //already initialized

    const drawingArea = initPage();

    const params = {
        width: 900,
        height: 600
    };

    const two = new Two(params);
    two.appendTo(drawingArea);

    //perform drawing instructions, this is defined in app.js
    draw(two);

    // render content, either once or 60 times per second for animated/changeable shapes
    if (metaInfo.isAnimated)
        two.play();
    else
        two.update();
}

function getData() {
    const scatterplots = {};
    scatterplots.plots = {
        "scatterplot_t1": [
            {
                "color":"#2c7bb6",
                "xPos": "10",
                "yPos": "22"
            },
            {
                "color":"#2c7bb6",
                "xPos": "58",
                "yPos": "6"
            },
            {
                "color":"#2c7bb6",
                "xPos": "25",
                "yPos": "5"
            },
            {
                "color":"#2c7bb6",
                "xPos": "77",
                "yPos": "60"
            },
            {
                "color":"#2c7bb6",
                "xPos": "8",
                "yPos": "3"
            },
            {
                "color":"#2c7bb6",
                "xPos": "88",
                "yPos": "7"
            },
            {
                "color":"#2c7bb6",
                "xPos": "44",
                "yPos": "15"
            },
            {
                "color":"#2c7bb6",
                "xPos": "24",
                "yPos": "9"
            },
            {
                "color":"#2c7bb6",
                "xPos": "30",
                "yPos": "5"
            },
            {
                "color":"#2c7bb6",
                "xPos": "32",
                "yPos": "20"
            },
            {
                "color":"#2c7bb6",
                "xPos": "8",
                "yPos": "51"
            },
            {
                "color":"#2c7bb6",
                "xPos": "40",
                "yPos": "26"
            },
            {
                "color":"#2c7bb6",
                "xPos": "15",
                "yPos": "15"
            },
            {
                "color":"#2c7bb6",
                "xPos": "30",
                "yPos": "20"
            },
            {
                "color":"#2c7bb6",
                "xPos": "60",
                "yPos": "60"
            },
            {
                "color":"#2c7bb6",
                "xPos": "50",
                "yPos": "40"
            },
            {
                "color":"#d7191c",
                "xPos": "11",
                "yPos": "20"
            },
            {
                "color":"#d7191c",
                "xPos": "5",
                "yPos": "61"
            },
            {
                "color":"#d7191c",
                "xPos": "16",
                "yPos": "24"
            },
            {
                "color":"#d7191c",
                "xPos": "9",
                "yPos": "30"
            },
            {
                "color":"#d7191c",
                "xPos": "5",
                "yPos": "32"
            },
            {
                "color":"#d7191c",
                "xPos": "87",
                "yPos": "50"
            },
            {
                "color":"#d7191c",
                "xPos": "11",
                "yPos": "12"
            },
            {
                "color":"#d7191c",
                "xPos": "50",
                "yPos": "7"
            },
            {
                "color":"#d7191c",
                "xPos": "55",
                "yPos": "18"
            },
            {
                "color":"#d7191c",
                "xPos": "65",
                "yPos": "25"
            },
            {
                "color":"#d7191c",
                "xPos": "70",
                "yPos": "39"
            },
            {
                "color":"#d7191c",
                "xPos": "76",
                "yPos": "36"
            },
            {
                "color":"#d7191c",
                "xPos": "83",
                "yPos": "43"
            },
            {
                "color":"#F5956B",
                "xPos": "40",
                "yPos": "20"
            },
            {
                "color":"#F5956B",
                "xPos": "10",
                "yPos": "31"
            },
            {
                "color":"#F5956B",
                "xPos": "5",
                "yPos": "33"
            },
            {
                "color":"#F5956B",
                "xPos": "59",
                "yPos": "6"
            },
            {
                "color":"#F5956B",
                "xPos": "25",
                "yPos": "5"
            },
            {
                "color":"#F5956B",
                "xPos": "13",
                "yPos": "20"
            },
            {
                "color":"#F5956B",
                "xPos": "44",
                "yPos": "41"
            },
            {
                "color":"#F5956B",
                "xPos": "5",
                "yPos": "25"
            },
            {
                "color":"#F5956B",
                "xPos": "80",
                "yPos": "70"
            },
            {
                "color":"#F5956B",
                "xPos": "51",
                "yPos": "3"
            },
            {
                "color":"#F5956B",
                "xPos": "12",
                "yPos": "55"
            },
            {
                "color":"#F5956B",
                "xPos": "10",
                "yPos": "13"
            }
        ],
        "scatterplot_t2": [
            {
                "color":"#F5956B",//
                "xPos": "10",
                "yPos": "22"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "59",
                "yPos": "6.5"
            },
            {
                "color":"#2c7bb6",
                "xPos": "25",
                "yPos": "5"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "77",
                "yPos": "59"
            },
            {
                "color":"#2c7bb6",
                "xPos": "8",
                "yPos": "3"
            },
            {
                "color":"#2c7bb6",
                "xPos": "88",
                "yPos": "7"
            },
            {
                "color":"#2c7bb6",
                "xPos": "44",
                "yPos": "15"
            },
            {
                "color":"#2c7bb6",
                "xPos": "24",
                "yPos": "9"
            },
            {
                "color":"#2c7bb6",
                "xPos": "30",
                "yPos": "5"
            },
            {
                "color":"#2c7bb6",
                "xPos": "32",
                "yPos": "20"
            },
            {
                "color":"#2c7bb6",
                "xPos": "8",
                "yPos": "51"
            },
            {
                "color":"#2c7bb6",
                "xPos": "40",
                "yPos": "26"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "10",
                "yPos": "13.5"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "29",
                "yPos": "20"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "60",
                "yPos": "59"
            },
            {
                "color":"#2c7bb6",
                "xPos": "50",
                "yPos": "40"
            },
            {
                "color":"#d7191c",
                "xPos": "11",
                "yPos": "20"
            },
            {
                "color":"#d7191c",
                "xPos": "5",
                "yPos": "61"
            },
            {
                "color":"#d7191c",
                "xPos": "16",
                "yPos": "24"
            },
            {
                "color":"#d7191c",
                "xPos": "9",
                "yPos": "30"
            },
            {
                "color":"#d7191c",
                "xPos": "5",
                "yPos": "32"
            },
            {
                "color":"#d7191c",
                "xPos": "87",
                "yPos": "50"
            },
            {
                "color":"#d7191c",
                "xPos": "11",
                "yPos": "12"
            },
            {
                "color":"#d7191c",
                "xPos": "50",
                "yPos": "7"
            },
            {
                "color":"#d7191c",
                "xPos": "55",
                "yPos": "18"
            },
            {
                "color":"#d7191c",
                "xPos": "65",
                "yPos": "25"
            },
            {
                "color":"#d7191c",//    
                "xPos": "75",
                "yPos": "16"
            },
            {
                "color":"#d7191c",
                "xPos": "76",
                "yPos": "36"
            },
            {
                "color":"#d7191c",
                "xPos": "83",
                "yPos": "43"
            },
            {
                "color":"#F5956B",//
                "xPos": "42",
                "yPos": "20"
            },
            {
                "color":"#F5956B",
                "xPos": "10",
                "yPos": "31"
            },
            {
                "color":"#F5956B",//
                "xPos": "5",
                "yPos": "34"
            },
            {
                "color":"#F5956B",//
                "xPos": "58",
                "yPos": "6"
            },
            {
                "color":"#F5956B",
                "xPos": "25",
                "yPos": "5"
            },
            {
                "color":"#2c7bb6",//
                "xPos": "13",
                "yPos": "20"
            },
            {
                "color":"#F5956B",
                "xPos": "44",
                "yPos": "41"
            },
            {
                "color":"#F5956B",
                "xPos": "5",
                "yPos": "25"
            },
            {
                "color":"#F5956B",//
                "xPos": "80",
                "yPos": "70.5"
            },
            {
                "color":"#F5956B",
                "xPos": "51",
                "yPos": "3"
            },
            {
                "color":"#F5956B",
                "xPos": "12",
                "yPos": "55"
            },
            {
                "color":"#F5956B",//
                "xPos": "10",
                "yPos": "13.5"
            }
        ]
    }
    return scatterplots;
}

//create plot frame and axis
function makeFrame(two){
    // Use 1.5x scale for all drawing
    const scale = 1.5;
    const rect_width = 350 * scale;
    const rect_heigh = 250 * scale;
    const x_origin = two.width/2;
    const y_origin = two.height/2 - 80 * scale;

    const rect =  two.makeRectangle(x_origin, y_origin, rect_width, rect_heigh);
    rect.fill = 'white';
    rect.noStroke();

    //draw axis
    let xAxis = new Two.Line(x_origin - 145 * scale, y_origin + 100 * scale, x_origin + 150 * scale,  y_origin + 100 * scale); // X Axis line
    xAxis.stroke = 'gray';

    let yAxis = new Two.Line(x_origin - 145 * scale, y_origin + 100 * scale, x_origin - 145 * scale,  y_origin - 105 * scale); // Y Axis line
    yAxis.stroke = 'gray';

    let xAxisTitle = new Two.Text("x-axis", x_origin, y_origin + 110 * scale, 'normal');
    let yAxisTitle = new Two.Text("y-axis", x_origin - 155 * scale, y_origin, 'normal');

    xAxisTitle.size = 13 * scale;
    xAxisTitle.fill = 'black';

    yAxisTitle.size = 13 * scale;
    yAxisTitle.alignment = 'center';
    yAxisTitle.fill = 'black';
    yAxisTitle.rotation = -1.6;

    two.scene.add(xAxisTitle);
    two.scene.add(yAxisTitle);
    two.scene.add(xAxis);
    two.scene.add(yAxis);

    return rect;
}

//scale plot and adjust x position to the plot frame
function xScale(x){
    // Map x in [0,100] to axis region: from (x_origin - 145*scale) to (x_origin + 150*scale)
    const scale = 1.5;
    const x_origin = 900/2;
    const minX = x_origin - 145 * scale;
    const maxX = x_origin + 150 * scale;
    return minX + (x / 100) * (maxX - minX);
}

//scale plot and adjust y position to the plot frame
function yScale(y){
    // Map y in [0,100] to axis region: from (y_origin + 100*scale) [bottom] to (y_origin - 105*scale) [top]
    const scale = 1.5;
    const y_origin = 600/2 - 80 * scale;
    const minY = y_origin + 100 * scale; // bottom
    const maxY = y_origin - 105 * scale; // top
    // Invert y so higher y is lower on screen
    return minY - (y / 100) * (minY - maxY);
}


//make sure that everything is loaded and all functions are ready to call before running framework
window.onload = start;
