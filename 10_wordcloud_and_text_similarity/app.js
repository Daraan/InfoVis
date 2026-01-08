"use strict";

function getTutorialInfo() {
    return {
        exerciseNum: 10,
        isAnimated: false
    };
}

// Setings
const DT = 12; // degreechange
const m = 1.25; // pitch


//
const degToRad = Math.PI / 180;
const MAX_FONT = 36;
const r = (m, t) => m * t;
const X = (x0, m, t) => x0 + m*t*degToRad * Math.cos(t*degToRad);
const Y = (y0, m, t) => y0 + m*t*degToRad * Math.sin(t*degToRad);

function fontsize(tft, tfmax){
    return Math.sqrt(tft / tfmax) * MAX_FONT;
    
}

function drawText(two, string, x, y, size){
    
    
}

function boxIntersect(b1, b2){
    
}

function doesOverlap(boxes, box){
    for (let i = 0; i<boxes.length; i++){
        let b1 = boxes[i];
        if (b1 == null){
            return false;
        }
        if (b1.right < box.left || box.right < b1.left 
           || (b1.bottom < box.top || box.bottom < b1.top))
            continue;
        return true;        
    }
    return false;
}



function updateXY(x,y, theta){
    x = X(x, m, theta);
    y = Y(y, m, theta);
    return [x,y];
}

function draw(two) {
    let data = getData().dataEx10;
    data = data.sort( (a,b)=> b.frequency - a.frequency);
    console.log(data.length, data[0], data[data.length-1]);
    // calc tfmax
    let tfmax = data[0].frequency;
    const boxes = [];
    const fonts = Array(data.length);
    data.forEach( (word,i) => {
        let y = two.height / 2;
        let x = two.width  / 2;
        let theta = 0;
        let size = fontsize(word.frequency, tfmax);
        let bb = getTextBoundingBox(two, word.term, x, y, size);
        let tries =0;
        while (doesOverlap(boxes, bb) && tries < 1000){
            theta += DT;
            [x,y] = updateXY(x,y, theta);
            bb = getTextBoundingBox(two, word.term, x, y, size);
            tries += 1;
        }
        boxes.push(bb);
        //console.log(bb);
        fonts[i] = size;
        // TODO check for overlaps
       // console.log("X", X(x, m, theta));
        //console.log(x,y);
        two.makeText(word.term, x, y, {size:size});
;    })
    
}

