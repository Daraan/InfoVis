"use strict";

const dotSize = 4;

function getTutorialInfo() {
    return {
        exerciseNum: 8,
        isAnimated: true,
    };
}

function drawScatterPlot(two, XY, colorData){
    const colorMap = getIrisColors();
    let scatterPlotDots = [];
    for (let i=0; i<XY.length; i++) {
        let circle = two.makeCircle(XY[i][0],
                                    XY[i][1], dotSize);
        circle.fill = colorMap[colorData[i]];
        circle.index_ = scatterPlotDots.length;
        scatterPlotDots.push(circle);
    }
    return scatterPlotDots;
}

function draw(two) {
    const drawingAreaElement = two.renderer.domElement;

    // 1. get IRIS data.
    const data = getData().dataEx7
    const data8 = getData().dataEx8;
    // 2. compute PCA or get data.
    /*const Z2T = pca(data.values)

    //*/
    // 3. draw projection.
    // 3.1 compute scales. (use the provided scale_data function)
    const scaled =  scale_data(data8, {width:two.width, height:two.height});
    //const scaled = scale_data(transpose(Z2T), {width:two.width, height:two.height});

    // 3.2 draw the points to the drawing area.
    let scatterPlotDots = drawScatterPlot(two, scaled, data.species);
    
    // 4. Build the two k-d trees (with new KDTree(data) respectivly).
    var kdPCA = new KDTree(scaled);
    //var kd4D = new KDTree(data.values);
    
    /**
     * 5. (Task 4d) Add eventListeners to the `drawingAreaElement` for mousemove and mouseleave for interactivity.
     * When the mousemove event triggers:
     *  d.1) get the position of the mouse pointer
     *  d.2) search in the k-d tree of the projection for the nearest point to the mouse pointer.
     *  d.3) use the nearest neighbor to search for the (k) nearest neighbor in the IRIS dataset.
     *  d.4) highlight both (sets of) points differently (i.e. radius, stroke)
     * On the mouseleave event, remove all highlights
     */
    var highlights = Array(15);
    //highlights[0] = scatterPlotDots[0];
    //scatterPlotDots[10].scale = 2;
    console.log("10 @", scatterPlotDots[10].position)
    
    function onMouseMove(e) {
        // Get mouse position relative to canvas
        const rect = drawingAreaElement.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        let point = [x, y];
        // Remove previous highlights
        for (let i = 0; i < 15; i++) {
            two.remove(highlights[i]);
        }
        let nnS = kdPCA.knn_search(point, Math.max(1, k_neighbors_Ex8));
        nnS.forEach((nn, i) => {
            let circle = two.makeCircle(nn.point[0], nn.point[1], dotSize + 3);
            highlights[i] = circle;
        });
    }
    two.renderer.domElement.addEventListener("mousemove", onMouseMove);
    two.renderer.domElement.addEventListener("mouseleave",
      e => {
          console.log("Leaving");
        highlights[0].scale = 1;
      });
    
}


var nodes = 0;

class KDTree {
    /**
     * Constructs the kd-tree.
     * @param {number[][]} data - The points to add in the KDTree.
     * @param {number} [depth = 0] - The depth of the overall KDTree.
     * @returns the root node of the kd-tree.
     */
    constructor(data, depth = 0, index = 0, indices = null) {
        // (Task 4a)
        this.depth = depth;
        if (data.length == 0) return;
        nodes += 1;
        // Track original indices
        if (!indices) {
            indices = Array.from({length: data.length}, (_, i) => i);
        }
        const axis = depth % data[0].length; // modulo k
        // Sort data and indices by direction
        let zipped = data.map((row, i) => ({row, idx: indices[i]}));
        zipped.sort((a, b) => a.row[axis] - b.row[axis]);
        let sortedData = zipped.map(z => z.row);
        let sortedIndices = zipped.map(z => z.idx);
        let median = Math.floor(sortedData.length / 2);
        this.split = sortedData[median];
        this.index = sortedIndices[median];
        if (sortedData.length > 1) {
            let before = sortedData.slice(0, median);
            let beforeIndices = sortedIndices.slice(0, median);
            this.before = new KDTree(before, depth+1, null, beforeIndices);
            if (sortedData.length > 2) {
                let after = sortedData.slice(median + 1);
                let afterIndices = sortedIndices.slice(median + 1);
                this.after = new KDTree(after, depth+1, null, afterIndices);
            }
        }
    }

    /**
     * Performs a nearest neighbor search. 
     * @param {number[]} point - The query point.
     * @param {Object} [best={distance:Infinity}] - The best found result.
     * @returns {{distance: number, point: number[], index: number}} the nearest neighbor.
     */
    nn_search(point, best = { distance: Infinity }) {
        // (Task 4b)
        if (point.length != this.split.length) {
            throw Error("Dimensions do not match: " + point.length + " vs. " + this.split.length);
        }
        let dist = calcDist(point, this.split);
        if (dist < best.distance) {
            best.distance = dist;
            best.point = this.split;
            best.index = this.index;
        }
        let axis = this.depth % point.length;
        let diff = point[axis] - this.split[axis];
        let first = diff >= 0 ? this.after : this.before;
        let second = diff >= 0 ? this.before : this.after;
        if (first) {
            best = first.nn_search(point, best);
        }
        // Check other side if hypersphere crosses splitting plane
        if (second && Math.abs(diff) < best.distance) {
            best = second.nn_search(point, best);
        }
        return { distance: best.distance, point: best.point, index: best.index };
    }

    /**
     * Performs a `k` nearest neighbor search.
     * @param {number[]} point - The query point.
     * @param {number} k - The number of nearest neighbors.
     * @param {Object} best - The best found result.
     * @returns {{distance: number, point: number[], index: number}[]} the `k` nearest neighbors.
     */
    knn_search(point, k = 5, best = []) {
        // (Task 4c)
        let dist = calcDist(point, this.split);
        if (best.length < k) {
            best.push({distance: dist, point: this.split, index: this.index});
            best.sort((a, b) => a.distance - b.distance);
        } else if (dist < best[best.length - 1].distance) {
            best[best.length - 1] = {distance: dist, point: this.split, index: this.index};
            best.sort((a, b) => a.distance - b.distance);
        }
        let axis = this.depth % point.length;
        let diff = point[axis] - this.split[axis];
        let first = diff >= 0 ? this.after : this.before;
        let second = diff >= 0 ? this.before : this.after;
        if (first) {
            best = first.knn_search(point, k, best);
        }
        // Check other side if hypersphere crosses splitting plane
        if (second && (best.length < k || Math.abs(diff) < best[best.length - 1].distance)) {
            best = second.knn_search(point, k, best);
        }
        // Return only as many as found (may be < k at leaf)
        let result = best.slice(0, k).map(nn => ({distance: nn.distance, point: nn.point, index: nn.index}));
        return result;
    }
}


function calcDist(point1, point2) {
    let vec = Array(point1.length);
    for (let i=0; i<point1.length;i++){
        vec[i] = point2[i] - point1[i];
    }
    return norm(vec);
}


function pca(A) {
    // Dimension is Mx4 for M samples
    // implement PCA here!
    // work with transposed
    let AT = transpose(A);
    // 1. calculate and subtract means
    const means = Array(AT.length)
    AT.forEach( (arr, idx) => {
        means[idx] = mean(arr)
    })
    AT = AT.map( (feature, idx) => feature.map( v => v-means[idx]))
    console.log("After", AT[0])
    // 2. compute covariance matrix
    const cov = covariance_matrix(AT); 
    console.log("Cov: --", cov);
    // dotSize. compte eigenvectors to get the transformation matrix
    const eigVec = transpose(transpose(eig(cov, dot)).slice(0,2));
    
    // 4. compute the PCA projection
    const Z2T = dot(transpose(eigVec), AT);
    return Z2T
}

/**
 * @param {number[]} a - The input array
 * @returns {number} The mean of the input array
 */
function mean(a) {
    // implement mean function here!
    return sum(a) / a.length
}


/**
 * @param {number[][]} A - Input matrix A.
 * @param {number[][]} B - Input matrix B.
 * @returns {number[][]} the dot product `A dot B`.
 */
function dot(A, B) {
    //implement dot product here!
    const al = A.length, aw = A[0].length;
    const bl = B.length, bw = B[0].length;
    if (aw != bl){
        throw RangeError("Dimensions do not match:" + aw +" x " + bl)
    }
    //const prod = Array(al).fill(Array(bw).fill(0)); // reuses the same array!
    const prod = Array(al).fill(null).map(() => Array(bw).fill(0));
    for (let i=0; i<al;i ++){
        for (let j=0; j<bw; j++){
            for (let k=0; k<aw; k++){ 
                prod[i][j] += A[i][k] * B[k][j]; // row*column
                
            }
        }
    }
    return prod;
    
}

/**
 *
 * @param {number[][]} A - The input matrix with `n` rows and `m` columns.
 * @returns {number[][]} the covariance matrix with `m` rows and `m` columns.
 */
function covariance_matrix(A) {
    // implement covariance matrix computation here:
    // Biased covariance matrix by AA^T
    return dot(A, transpose(A))
}
