"use strict";

function getTutorialInfo() {
    return {
        exerciseNum: 2, //make sure that this is the right number of the current exercise
        isAnimated: false, //if set to true, shapes will be rendered roughly 60 times per second
    };
}

// Calculate the average of all the numbers
function calcMean(data) {
    const mean = (data.reduce((sum, next) => sum + next)) / data.length;
    return mean;
};

// Calculate variance
function calcVar(data) {
    const average = calcMean(data);
    const squareDiffs = data.map((value) => {
        const diff = value - average;
        return diff * diff;
    });
    const variance = calcMean(squareDiffs);
    return variance;
};

function calcSdt(data){
    return Math.sqrt(calcVar(data));
}

function draw(two) {
    /* perform drawing operations using 'two'
     * you can find a comprehensive documentation on https://two.js.org
     */
    const data = getData().dataEx2;
    //makeHistorgramForK(data, k, method)
    //makeHistogramForH(data, h, method)
    //createRectForHistogramBin(bin, histgram)
    //drawAxes(histgram, two)
    const n       = data.length
    const sqrtK   = Math.sqrt(n);
    const sturgeK = Math.log2(n+1);
    
    const scottH = 3.5 * calcSdt(data) / (Math.cbrt(n));

    var histSqrt = makeHistogramForK(data, sqrtK, 'squareroot');
    //-------------
    histSqrt.forEach( bin => {
        let rect = createRectForHistogramBin(bin, histSqrt);     
        two.add(rect);
    });
    drawAxes(histSqrt, two);
    // ---------
    var histSturge = makeHistogramForK(data, sturgeK, 'sturges')
    //histSturge.offset_y = histSqrt.offset_y * 2.5;
    histSturge.forEach( bin => {
        two.add(createRectForHistogramBin(bin, histSturge));
    });
    drawAxes(histSturge, two);

    var histScott = makeHistogramForH(data, scottH, 'scotts')
   // histSturge.offset_y = histSqrt.offset_y * 2.5;
    histScott.forEach( bin => {
        two.add(createRectForHistogramBin(bin, histScott));
    });
    drawAxes(histScott, two);
}