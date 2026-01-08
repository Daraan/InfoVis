"use strict";


function getTutorialInfo() {
    return {
        exerciseNum: 3,  //make sure that this is the right number of the current exercise
        isAnimated: false  //if set to true, shapes will be rendered roughly 60 times per second
    };
}

function draw(two) {
    const canvasW = two.width;
    const canvasH = two.height;

    const defaultStyles = {
          size: two.width * 0.02,
          weight: 400,
          fill: "black",
        };
    const data = getData().dataEx3;
    const titleThreshold = 15 // px for b)
    
    var depth = 0;            // how many columns
    
	/** First walkthrough to calculate weights of parents 
	* as well to find how many levels / columns the diagramm has.
	*/
    function walkForward(node, level) {
        if ("children" in node) {
            let weight = 0;
            for (let i in node.children) {
                weight += walkForward(node.children[i], level+1);
            }
            node.weight = weight;
        }
        if (level > depth){
            depth = level;
        }
        return node.weight;
    }
    
	/** Second walkthrough to draw the nodes when the total
	* weights and columns are known.
	*/
    function drawNode(node, YTop) {
        let height = heightPerWeigth * node.weight
        let center = YTop + height / 2;
        let rect   = two.makeRectangle(X, center, width, node.weight * heightPerWeigth);
        rect.fill   = "#ADC7EA"; // fill with blueish color
        rect.stroke = "#444";    // make sure that the rectangle has a border

        // Draw Text if big enough.
        if (height > titleThreshold) {
            let text = two.makeText(node.name, X, center, defaultStyles);  
        }
        if ("children" in node) {
            X += width;  // One column to the right.
            for (let i in node.children) {
                let cW = drawNode(node.children[i], YTop);
                YTop += cW * heightPerWeigth;
            }
            X -= width;
        } 
        return node.weight;
    }

    // -----
    
    [data].forEach(node => walkForward(node, 0));

	// After first traversal we know columns and weigth distribution.
    const width = (canvasW) / (depth+1);
    var X = width / 2;
    const heightPerWeigth = canvasH / data.weight; // canvasH / totalWeigths

    [data].forEach(node => drawNode(node, 0));
    
}