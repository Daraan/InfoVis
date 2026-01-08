"use strict";

function getTutorialInfo() {
    return {
        exerciseNum: 11,
        isAnimated: true,
    };
}

const POWER = 4;
const GRIDSIZE = 64;

function IDW(points, grid){
    const matrix = Array(grid.length)
    grid.forEach( (x, i) => {
        matrix[i] = Array(d.length)
        grid[i].forEach( (y, j) => {
            let s = 0;
            let d = 0;
            points.forEach( (p, k) => {
                s += p / y[k];
                d += 1 / y[k]; // y = wijk
            });   
        })
    }  );
    
}

function calcW (point, cell, p) {
    return Math.pow( // Root
        (Math.pow( point[0] - cell[0], p )
        + Math.pow( point[1] - cell[1], p  ) )
        , 1/p // p th root
    );
}



function draw(two) {
    // 1. get the data
    let data = getData().dataEx11;
    /*
"features": [
		{
			"type": "Feature",
			"properties": {
				"cadmium": 11.7,
				"copper": 85,
				"lead": 299,
				"zinc": 1022,
				"elev": 7.909,
				"dist": 0.00135803,
				"om": 13.6,
				"ffreq": "1",
				"soil": "1",
				"lime": "1",
				"landuse": "Ah",
				"dist.m": 50
			},
			"geometry": {
				"type": "Point",
				"coordinates": [
					3.313584120051278,
					47.975197421582688
				]
			}
		},*/

    
    /* 2. define the resolution of the grid
        use the make_grid function */
    const grid = make_grid(data, GRIDSIZE);
    console.log("Grid", grid);
    data = data.features
    
    /* 3. interpolate the values given in data using IDW
            (Inverse distance weighting)
        with the shepard method for each grid cell */

    let weights = Array(GRIDSIZE);
    let min = Infinity;
    let max = -Infinity;
    weights = weights.map( _ => Array(GRIDSIZE));
    weights = grid.map( (cells,i) =>
        cells.map( (cell,j) => {
            const WIJ = data.map( (point, k) => calcW(point.geometry.coordinates, cell, POWER))
            let s = 0;
            let d = 0;
            /* Pk is the value (the actual measurement) of 
        the datapoint (In this task it is one of the
        concentration of heavy metals)*/
            data.forEach( (point, k) => {
                s+= point.properties[property] / WIJ[k];
                d+=1 / WIJ[k]
            }  )
           // console.log("IDW", s/d, "s", s, d, WIJ);
            const IDW  = s/d;
            if (IDW < min)
                min = IDW;
            if (IDW > max)
                max = IDW;
            return IDW;
        }))
    console.log("W", weights, min, max);
    
    
    /* 4. either min-max normalize all the interpolated values and use a given colorscale
        or do it during the drawing step. The given colorscales take an input between 0 and 1. */
    const range = max - min;
    weights = weights.map( row => row.map(w => (w -min) / (range)));

// viridis, cividis, magma, plasma, inferno
    
    /* 5. compute the size of the grid cells in respect to the drawingAreas width/height, 
        and the resolution of the grid, and then draw the rectangles colored accordingly*/
    const stepX = two.width / (GRIDSIZE);
    let x = stepX / 2;
    const stepY = two.height / (GRIDSIZE);
    let y = stepY / 2;
    
    function drawCell(weight, x, y){
        const rect = two.makeRectangle(x, y, stepX, stepY);
        rect.fill = viridis(weight);
    }

    function cellToGrid(unscaledNum, minAllowed, maxAllowed, max, min) {
      return (maxAllowed - 0) * (unscaledNum - min) / (max - min) + minAllowed;
    }

    weights.forEach( (row,i) => {
        x = stepX / 2;
        y += stepY;
        row.forEach( (w, j) => {
            x += stepX;
            /* // Is mirrowed as well
drawCell(w, cellToGrid(grid[i][j][0], stepX / 2, two.width - stepX / 2,
                                  grid[0][0][0], grid[GRIDSIZE-1][0][0]),
            cellToGrid(grid[i][j][1], stepY / 2, two.height - stepY -2,
                                  grid[0][0][1], grid[0][GRIDSIZE-1][1])        
                    ); */
            drawCell(w, x, y);
        });
    })
    
}

