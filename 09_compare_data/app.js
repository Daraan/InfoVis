"use strict";

const TOLERANCE = 0.01; // For stopping the iteration
const MAX_ITER  = 40;

function getTutorialInfo() {
    return {
        exerciseNum: 9,
        isAnimated: false
    };
}

function drawToUnitSquareScatterCentroids(two, vec, color) {
    const nodeCircle = two.makeStar(250 + vec[0] * 400, 500 - vec[1] * 400, 12, 4, 5);
    nodeCircle.fill = color;
    nodeCircle.linewidth = 1;
}

function draw(two) {
    //TODO (c): play around with different values of k
    const k = 3;
    //-------------
    const colors = getTenDistinctColors();
    let data = getData().dataEx9;
    // make a vector out of it
    console.log(data[0]);
    //data = data.map( point => new Two.Vector(point[0], point[1]));
    console.log(data[0]);
    const [clusters, centroids] = getClustering(k, data);
    
    drawUnitSquareScatterPlotAxes(two);
    for (let i = 0; i < clusters.length; i++) {
        drawToUnitSquareScatterPlot(two, clusters[i], colors[i]);
    }
    for (let i = 0; i < centroids.length; i++) {
        drawToUnitSquareScatterCentroids(two, centroids[i], colors[i]);
    }
}

const argFact = (compareFn) => (array) => array.map((el, idx) => [el, idx]).reduce(compareFn)[1]

const argmax = argFact((min, el) => (el[0] > min[0] ? el : min))
const argmin = argFact((max, el) => (el[0] < max[0] ? el : max))

function dist(x1, x2){
    return x1.subtract(x2).length();
}


function dist(u, v){
    let V = v;
    return Math.sqrt(
        u.map( (a, i) => Math.pow(V[i]-a, 2)).reduce((total, item) => total + item)
    ); // difference
}

function assign_cluster(x, centroids){
   // # Abstand zwischen jedem Punkt und allen centroids
    const distances = Array(centroids.length);
    centroids.forEach( (c, i) => {
        distances[i] = dist(x,c);
    } )
    
    //# Finde Index zum cluster mit kleinstem Abstand
   // console.log("dists", distances, argmin(distances));
    return argmin(distances);
}


function initKMeans(k, data){
//# Draw random start centroids
    let centroids;
    let distinct = false; // Assure there are k different centroids. Inefficient if k is big.
    let tries = 0;
    while (!distinct && tries < 5) {
        tries += 1; // TODO remove
        console.log("Looping", data[0]);
        distinct = true;
        centroids = math.pickRandom(data, {number:k, elementWise: false});
        console.log("cents", centroids);
        // Assure they are distinct
        centroids.forEach( (c1, i) => {
            centroids.forEach( (c2, j) => {
                if (c1[0]==c2[0] && c1[1]==c2[1] && i !=j){
                    distinct = false;
                    console.log("Chaning for", c1, c2, i, j);
                }
               // console.log("cs", c1, c2);
            })
        })
    }
    console.log("Initial centers", centroids, centroids[0], centroids[1], centroids[2], "Tries", tries);

    let clusters = Array(data.length);
    for (let i = 0; i< data.length; i++){
        clusters[i] = assign_cluster(data[i], centroids);
    }
    return [centroids, clusters];
}


// returns points belonging to cluster i
function filter_cluster(X, clusters, i){
    const mask = clusters.map( c => c== i);
    return X.filter( (item, i) => mask[i] ); 
}


function update_centroids(X, centroids, clusters){
    // Für jedes Cluster bilde Durchschnitt aller Punkte
    // Neues Zentrum ist dieser Durchschnitt
   // console.log("calcing mean", centroids[0], clusters[0], X[0]);
    for (let i = 0; i< centroids.length; i++){
        let f = filter_cluster(X, clusters, i);
        //console.log("F:", i, f);
        let c = math.mean(f, 0); // TODO maybe axis 1
        centroids[i] = c;
    }
    console.log
    return centroids;
}

/* return one array, that contains k arrays each containing
the corresponding data items of the respective cluster.*/
function getClustering(k, data) {
    if(k <= 1)
        return [data];
    if (k > data.length) {
        throw Error("More clusters than data points");
    }

    // Init start config
    let [centroids, clusters] = initKMeans(k, data);
    //console.log("clusters", clusters);
    //TODO (a): perform k-Means clustering
    let iter = 0;
    let centroids_diff = TOLERANCE +1;
    while (centroids_diff > TOLERANCE && iter < MAX_ITER){
        let prev_centroids = [...centroids];
        // Update centroids
        centroids = update_centroids(data, centroids, clusters)
        // Update clusters
        for (let i = 0; i< data.length; i++){
            clusters[i] = assign_cluster(data[i], centroids);
        }
        // Update difference
        centroids_diff = 0;
        prev_centroids.map( (p, i) => {
            centroids_diff += dist(p, centroids[i]);
        });
        console.log("Iter", iter, "Dif:", centroids_diff);
        iter += 1;
    }


    // Results
    const res = Array(); // could be better
    for (let j=0; j <k; j++){
        const X = filter_cluster(data, clusters, j);
        console.log(j, ":", X);
        res.push( X);
    }
    return [res, centroids];
}
