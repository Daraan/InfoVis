"use strict";

function getTutorialInfo() {
    return {
        exerciseNum: 4,
        isAnimated: true
    }
}

function draw(two) {
    // get graph data
    let graph = getData().dataEx4;
    //console.log(graph);
    console.log( 
        graph.nodes[0].position,"\n", graph.nodes[0].displacement);
    
    two.bind('update',
        frameCount => {
            const iteration = frameCount % totalIterations;
      
            // reset the graph
            if (iteration === 0) {
                graph = getData().dataEx4
            }

            fdl(graph, iteration);

            // Removes the current graph from the instance's scene
            two.clear();

            // draws the graph
            makeGraph(two, graph)
        });
}

/**
    didn't realize it's a Vector object, wellp...
*/
function norm(vec) {
    let length = Math.sqrt( Math.pow(vec.x, 2) + Math.pow(vec.y, 2));
    if (length == 0)
        return 0
    vec.x /= length;
    vec.y /= length;
    return length
}

function fdl(graph, iteration) {    
    // For each node
    graph.nodes.forEach(nodeV => {
        nodeV.displacement = {x: 0, y:0};
        graph.nodes.forEach(nodeU => {
            if (nodeV == nodeU)
                return;
            const delta = {x: nodeV.position.x - nodeU.position.x, 
                           y: nodeV.position.y - nodeU.position.y};
            const lengthD = norm(delta); // delta is normed
            const fac = fr(lengthD);
            nodeV.displacement.x += delta.x * fac;
            nodeV.displacement.y += delta.y * fac;
            /*if (Number.isNaN(nodeV.displacement.x) ) {
                console.log("Throw Nan", delta, fac, lengthD, nodeV);
                throw Error("Nan 1");
            }*/
        })
    });
    // For each edge
    //  merge with upper loop? Can#t as displacements are set to 0
    graph.nodes.forEach(nodeV => 
        nodeV.adjacentNodes.forEach(nodeU => {
            const delta = {x: nodeV.position.x - nodeU.position.x, 
                           y: nodeV.position.y - nodeU.position.y};
            const lengthD = norm(delta); // delta is normed
            const fac = fa(lengthD);
            const dX = delta.x * fac;
            const dY = delta.y * fac;
            nodeV.displacement.x -= dX;
            nodeV.displacement.y -= dY;
            nodeU.displacement.x += dX;
            nodeU.displacement.y += dY;    
            if (Number.isNaN(nodeV.displacement.x) )
                throw Error("Nan IN");
    }));

    // For each node2
    graph.nodes.forEach(nodeV => {
        const lengthD = norm(nodeV.displacement); // displacement is normed
        const t = cool(iteration);
        nodeV.position.x = nodeV.position.x + nodeV.displacement.x * Math.min(lengthD, t);
        nodeV.position.y = nodeV.position.y + nodeV.displacement.y * Math.min(lengthD, t);
        // Limit to screen
        nodeV.position.x = Math.min(drawingArea.width, 
                                    Math.max(0, nodeV.position.x));
        nodeV.position.y = Math.min(drawingArea.height, 
                                    Math.max(0, nodeV.position.y));
        //if (Number.isNaN(nodeV.position.x) || Number.isNaN(nodeV.position.y) )
        //    throw Error("Nan");*/
    })    
}
