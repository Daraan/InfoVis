"use strict";

const GRIDSIZE = 8;

function getTutorialInfo() {
    return {
        exerciseNum: 12,
        isAnimated: true,
    };
}

function draw_grid(two) {
    // get the data

    //console.log(data, ending_time, starting_time);
    /* sensor_data (the data to visualize),
lon_extent and lat_extent (the respective minimum and maxium coordinates of the given
sensor data). */
    console.log("times:" , data.sensor_data[0].timestamp, starting_time.valueOf(), data.sensor_data[0].timestamp > starting_time.valueOf());
    // a) filter data between starting_time and ending_time
    let sensor_data = data.sensor_data.filter(
        e => starting_time.valueOf() <= e.timestamp && e.timestamp <=  ending_time.valueOf());
    console.log("sensor", sensor_data);
    // compute the grid
    // attributes: grid and values.
    console.log("marking");
    /* input an array of the extents of the longitude
and latitude values, and as second argument the number of gridcells in longitude and latitude
direction */
    const grid_data = make_grid([[data.lon_extent[0], data.lon_extent[1]], 
                                 [data.lat_extent[0], data.lat_extent[1]]], 
                                [20, 30]); // steps_lon, steps_lat
    console.log("Grud", grid_data);
    // compute the IDW
    const weights = IDW(sensor_data, grid_data); // property is filtered inside
    console.log("WIS", weights);

    
    
    // draw the grid
    let x = 0;
    let y = 0;
    const stepX = two.width  / grid_data.steps_lat;
    const stepY = two.height / grid_data.steps_lon;
    console.log("Steps:", stepX, stepY);
    
    const lon_scale = l => ( two.height *  (l - data.lon_extent[0]) / (data.lon_extent[1] - data.lon_extent[0]));
    const lat_scale = l => ( two.width *  (l - data.lat_extent[0]) / (data.lat_extent[1] - data.lat_extent[0]))
    
    const minw = Math.min(...weights.values);
    const maxw = Math.max(...weights.values);
    const weight_scale = w => (  (w - minw) / (maxw - minw));

    console.log("canvas", two.height, two.width, data.lat_extent, lat_scale(data.lat_extent[0]), lat_scale(data.lat_extent[1]));

    let val_idx = 0;
    weights.grid.forEach( row => {
        x = stepX / 2;
        y += stepY;
        row.forEach(cell => {
            x += stepX;
            const rect = two.makeRectangle(lat_scale(cell[1]) + stepX/2, lon_scale(cell[0]) + stepY/2, stepX, stepY);
            if (val_idx < 10)
               console.log("plotted", cell, "at", lon_scale(cell[0]), lat_scale(cell[1]) );
            let w = weights.values[val_idx++];
            rect.fill = viridis(weight_scale(w));
        })
    })
    
    // draw german
    drawGermany(two, lon_scale, lat_scale); // scaling functions
}

var data;

function draw(two) {    
    console.log("getting data");
    data = getData().dataEx12; 
    
    selection_property.addEventListener("input", (event) => {
        two.clear();
        // task 2e
        property = event.target.value;
        draw_grid(two);
    });

    starting_time_slider.addEventListener("change", (event) => {
        // task 2e
        const time = event.target.value;
        starting_time = time;
        ending_time   = time + 60000;
        draw_grid(two);
    });

    starting_time_slider.addEventListener("input", (event) => {
        // task 2e
        console.log(event.target.value);
        const time = event.target.value;
        let date = new Date();
        date.setTime(time);
        // dirty...........
        let s = date.getHours()+":"+date.getMinutes()+":"+date.getSeconds() + " - ";
        s = date.toLocaleTimeString() + " - ";
        date.setTime(parseInt(time)+60000);
        starting_time_span.textContent = s + date.toLocaleTimeString()
    });

    
    draw_grid(two);
}