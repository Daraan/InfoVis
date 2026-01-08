"use strict";

let metaInfo;
let main;

let k_neighbors_Ex8 = false;

let selection_property;
let property = "P1";

let starting_time_slider;
let starting_time_span;
let starting_time = new Date("2022-07-10 10:00:00");
let ending_time = new Date(starting_time.getTime() + 60000);



function initPage() {
    //populate page with required elements, e.g., header for title and drawing area
    main = document.getElementById("main");
    metaInfo = getTutorialInfo(); //should be provided in app.js
    if (!metaInfo) metaInfo = { groupNames: "ERROR", exerciseNum: "ERROR" };


    const groupBlock = document.createElement("h2");
    groupBlock.style.fontFamily = "sans-serif";
    groupBlock.style.margin = "1rem auto";
    groupBlock.style.textAlign = "center";
    groupBlock.style.color = "gray";
    groupBlock.textContent = metaInfo.groupNames;
    main.appendChild(groupBlock);

    const controls_container = document.createElement("div");
    controls_container.style.fontFamily = "sans-serif";
    controls_container.style.margin = "1rem auto";
    controls_container.style.textAlign = "center";

    // selection for property
    const selection_label = document.createElement("label");
    selection_label.textContent = "Select Property: ";
    selection_property = document.createElement("select");
    for (const prop of ["P1", "P2"]) {
        const selection_option = document.createElement("option");
        selection_option.value = prop;
        selection_option.text = prop;
        selection_property.appendChild(selection_option);
    }
    selection_property.value = property;
    selection_label.appendChild(selection_property);

    // selection for time
    const starting_time_label = document.createElement("label");
    starting_time_label.textContent = "Select start: ";
    starting_time_slider = document.createElement("input");
    starting_time_slider.type = "range";
    starting_time_slider.min = new Date("2022-07-10 10:00:00").getTime();
    starting_time_slider.max = new Date("2022-07-10 10:59:00").getTime();
    starting_time_slider.value = starting_time.getTime();
    //starting_time.setTime(starting_time_slider.value);
    starting_time_span = document.createElement("span");
    starting_time_span.textContent = `${starting_time.toLocaleTimeString("de-DE")} - ${new Date(starting_time.getTime() + 60000).toLocaleTimeString("de-DE")}`;
    starting_time_label.appendChild(starting_time_slider);
    starting_time_label.appendChild(starting_time_span);

    controls_container.appendChild(selection_label);
    controls_container.appendChild(document.createElement("br"));
    controls_container.appendChild(starting_time_label);

    main.appendChild(controls_container);

    const drawingArea = document.createElement("div");
    drawingArea.id = "mainCanvas";
    drawingArea.style.width = "624px";
    drawingArea.style.height = "736px";
    drawingArea.style.margin = "4rem auto";
    main.appendChild(drawingArea);

    return drawingArea;
}

function start() {
    if (document.getElementById("mainCanvas")) return; //already initialized

    const drawingArea = initPage();

    const params = {
        width: 624,
        height: 736,
    };

    const two = new Two(params);
    two.appendTo(drawingArea);
    //perform drawing instructions, this is defined in app.js
    draw(two);

    // render content, either once or 60 times per second for animated/changeable shapes
    if (metaInfo.isAnimated) two.play();
    else two.update();
}

function getData() {
    const res = {};
    res.germany = germany;
    res.dataEx12 = {
        sensor_data,
        lon_extent: [5.872058868408487, 15.03811264038086],
        lat_extent: [47.26985931396479, 55.05652618408226],
    };

    return res;
}

// functions for exercise 1 (stacked bar chart)
function getBlueRedColorScale(numColors) {
    switch (numColors) {
        case 2:
            return ["#00429d", "#93003a"];
        case 3:
            return ["#00429d", "#b5b5b5", "#93003a"];
        case 4:
            return ["#00429d", "#527eb7", "#d64b66", "#93003a"];
        case 5:
            return ["#00429d", "#527eb7", "#b5b5b5", "#d64b66", "#93003a"];
        case 6:
            return ["#00429d", "#3f69af", "#6393bf", "#db6d7c", "#c72c54", "#93003a"];
        case 7:
            return ["#00429d", "#3f69af", "#6393bf", "#b5b5b5", "#db6d7c", "#c72c54", "#93003a"];
        case 8:
            return ["#00429d", "#355faa", "#527eb7", "#6c9dc2", "#d97e88", "#d64b66", "#bc1d4d", "#93003a"];
        case 9:
            return ["#00429d", "#355faa", "#527eb7", "#6c9dc2", "#b5b5b5", "#d97e88", "#d64b66", "#bc1d4d", "#93003a"];
        case 10:
            return ["#00429d", "#2e59a8", "#4772b2", "#5c8abc", "#72a4c4", "#d68990", "#da5f73", "#ce385b", "#b51548", "#93003a"];
        default:
            throw new Error("invalid value for parameter numColors");
    }
}

function getIrisColors() {
    return {
        "Iris-setosa": "#e15759",
        "Iris-virginica": "#f28e2c",
        "Iris-versicolor": "#4e79a7",
    };
}

// functions for exercise 2 (KDE)
function _x_scale_for_ex2(num) {
    return 50 + (num / 100) * 800;
}

function _y_scale_for_ex2(num) {
    return 600 - 50 - (num / 0.05) * 500;
}

function drawAxesForExercise2(two) {
    // x
    two.makeLine(_x_scale_for_ex2(0), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(100), _y_scale_for_ex2(-0.001));
    two.makeLine(_x_scale_for_ex2(0), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(0), _y_scale_for_ex2(-0.002));
    two.makeLine(_x_scale_for_ex2(100), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(100), _y_scale_for_ex2(-0.002));
    two.makeText("0", _x_scale_for_ex2(0), _y_scale_for_ex2(-0.004));
    two.makeText("100", _x_scale_for_ex2(100), _y_scale_for_ex2(-0.004));

    // y
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0), _x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0.05));
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0), _x_scale_for_ex2(0) - 6, _y_scale_for_ex2(0));
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0.05), _x_scale_for_ex2(0) - 6, _y_scale_for_ex2(0.05));
    two.makeText("0", _x_scale_for_ex2(0) - 15, _y_scale_for_ex2(0));
    const t = two.makeText("0.05", _x_scale_for_ex2(0) - 25, _y_scale_for_ex2(0.05));
}

function createPathFromXY(X, Y) {
    const anchors = [];
    X.forEach((x_, i) => {
        anchors.push(new Two.Anchor(_x_scale_for_ex2(x_), _y_scale_for_ex2(Y[i])));
    });

    const path = new Two.Path(anchors, false, false);
    path.stroke = "blue";
    path.linewidth = 1;
    path.closed = false;

    return path;
}

/**
 * This method takes a graph object and creates the twojs shapes for rendering
 *
 * @param graph Input graph
 * @return List of geometries that can be rendered by the framework
 */
function makeGraph(two, graph) {
    const DIAMETER = 10;
    // add all links
    graph.nodes.forEach((node) => {
        // add all links to adjacent nodes
        node.adjacentNodes.forEach((adjacentNode) => {
            const line = two.makeLine(node.position.x, node.position.y, adjacentNode.position.x, adjacentNode.position.y);
            line.stroke = "gray";
            line.linewidth = 2;
        });
    });
    // add all nodes
    graph.nodes.forEach((node) => {
        const nodeCircle = two.makeCircle(node.position.x, node.position.y, DIAMETER);
        nodeCircle.fill = "#516482";
        nodeCircle.linewidth = 2;
        two.makeText(node.nodeID, node.position.x, node.position.y, { size: 10, alignment: "center", stroke: "white" });
    });
}

// amount of iterations for exercise 4
const totalIterations = 350;

//drawing area for exercise 4
const drawingArea = {
    width: 624,
    height: 736,
};

/**
 * The attractive force function used in the Fruchterman-Reingold algorithm.
 * @param {number} d
 */
function fa(d) {
    if (Number.isNaN(d)) {
        return 0;
    }
    return Math.abs(d ** 2 / l);
}

/**
 * The repulsion force function used in the Fruchterman-Reingold algorithm.
 * @param {number} d
 */
function fr(d) {
    if (Number.isNaN(d) || d === 0) {
        return 0;
    }
    return Math.abs(-(l ** 2) / d);
}

/**
 * The cooling function used to reduce the force applied to the nodes.
 * @param {number} iteration  originally the old temperature - For this assignment, use the current iteration.
 * @return the cooldown factor.
 */
function cool(iteration) {
    const maxCool = 2;
    let coolProgress = iteration / 349.0;
    coolProgress = (Math.pow(10, -coolProgress) - 0.1) * 1.111;
    return coolProgress * maxCool;
}

/**
 * Computes the 2 biggest Eigenvectors of the given input matrix.
 * @param {number[][]} A - The input matrix.
 * @param {function} dot - A function computing the dot product between two matrices.
 * @returns {number[][]} the transformation matrix consisting of the 2 biggest Eigenvectors.
 * @see {@link http://mlwiki.org/index.php/Power_Iteration#QR_Algorithm}
 */
function eig(A, dot) {
    let Z = Array.from({ length: A.length }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1]); // random initializing matrix, rows equals to input matrix, 2 columns
    let QR = qr_givens(Z, dot);
    let max_iterations = 100;
    while (max_iterations--) {
        Z = dot(A, QR.Q);
        QR = qr_givens(Z, dot);
    }
    return QR.Q;
}

/**
 * @private
 * @param {number[][]} A
 * @returns {number[][]}
 */
function clone(A) {
    return A.map((row) => row.slice()); // copy A
}

/**
 * @param {number[][]} A - The input matrix with `n` rows and `m` columns
 * @returns {number[][]} the transposed matrix with `m` rows and `n`  columns
 */
function transpose(A) {
    // implement function for transposing a matrix here!
    const rows = A.length;
    const cols = A[0].length;
    return Array.from({ length: cols }, (_, j) => {
        return Array.from({ length: rows }, (_, i) => A[i][j]);
    });
}

/**
 * @private
 * @param {number} a
 * @param {number} b
 * @returns {number[]}
 */
function givensrotation(a, b) {
    if (b == 0) {
        return [1, 0];
    } else {
        if (Math.abs(b) > Math.abs(a)) {
            const r = a / b;
            const s = 1 / Math.sqrt(1 + r ** 2);
            const c = s * r;
            return [c, s];
        } else {
            const r = b / a;
            const c = 1 / Math.sqrt(1 + r ** 2);
            const s = c * r;
            return [c, s];
        }
    }
}

/**
 * Computes the QR decomposition of given input matrix.
 * @private
 * @param {number[][]} A - The input matrix.
 * @returns {{Q: number[][], R: number[][]}} the orthogonal matrix Q of the QR decomposition of the input matrix.
 * @see {@link https://en.wikipedia.org/wiki/QR_decomposition#Using_the_Gram%E2%80%93Schmidt_process}
 */
function qr_givens(A, dot) {
    const rows = A.length;
    const cols = A[0].length;
    let Q = [];
    let R = clone(A);
    for (let i = 0; i < rows; ++i) {
        Q.push(Array.from({ length: rows }, (_, j) => (i == j ? 1 : 0)));
    }

    for (let j = 0; j < cols; ++j) {
        for (let i = rows - 1; i > j; --i) {
            const [c, s] = givensrotation(R[i - 1][j], R[i][j]);
            if (c == 1 && s == 0) continue;
            const Gji = [];
            for (let ii = 0; ii < rows; ++ii) {
                Gji.push(Array.from({ length: rows }, (_, jj) => (ii == jj ? 1 : 0)));
            }
            Gji[i - 1][i - 1] = c;
            Gji[i - 1][i] = -s;
            Gji[i][i - 1] = s;
            Gji[i][i] = c;

            R = dot(transpose(Gji), R);
            Q = dot(Q, Gji);
        }
    }

    return { Q, R };
}

/**
 * @private
 * @param {number[]} a
 * @returns {number}
 */
function norm(a) {
    let res = 0;
    a.forEach((v) => (res += Math.pow(v, 2)));
    return Math.sqrt(res);
}

/**
 * @private
 * @param {number[]} a
 * @returns {number}
 */
function sum(a) {
    let res = 0;
    a.forEach((v) => (res += v));
    return res;
}

/**
 * A convinience function to scale datapoints.
 * @param {number[]} domain - The domain, describing range of the possible values.
 * @param {number[]} range - The range, Where the values should be mapped to.
 * @returns {function} which maps an input value to the given range.
 */
function scale([lo, hi], [from, to]) {
    const domain_span = Math.abs(hi - lo);
    const range_span = Math.abs(to - from);
    return (v) => ((v - lo) / domain_span) * range_span + from;
}

/**
 * A function scaling the given data to fit into the `drawingArea`, while
 * keeping its aspect ratio.
 * @param {[number, number][]} data - The data to scale.
 * @param {{width: number, height: number}} drawingArea - The available drawingArea.
 * @returns {[number, number][]} the scaled data.
 */
function scale_data(data, drawingArea) {
    let min_x = Infinity;
    let max_x = -Infinity;
    let min_y = Infinity;
    let max_y = -Infinity;

    data.forEach(([x, y]) => {
        min_x = Math.min(min_x, x);
        max_x = Math.max(max_x, x);
        min_y = Math.min(min_y, y);
        max_y = Math.max(max_y, y);
    });
    const span_x = max_x - min_x;
    const span_y = max_y - min_y;

    const excess = Math.abs(span_x - span_y);
    if (span_x > span_y) {
        min_y -= excess / 2;
        max_y += excess / 2;
    } else {
        min_x -= excess / 2;
        max_x += excess / 2;
    }

    const x_scale = scale([min_x, max_x], [50, drawingArea.width - 50]);
    const y_scale = scale([min_y, max_y], [50, drawingArea.height - 50]);

    return data.map(([x, y]) => [x_scale(x), y_scale(y)].map(Math.round));
}

function extent(arr) {
    let min = Infinity;
    let max = -Infinity;
    arr.forEach((value) => {
        if (value > max) max = value;
        if (value < min) min = value;
    });
    return [min, max];
}

/** */
function make_grid([[min_lon, max_lon], [min_lat, max_lat]], [steps_lon, steps_lat]) {
    const span_lon = max_lon - min_lon;
    const span_lat = max_lat - min_lat;
    const step_size_lon = span_lon / steps_lon;
    const step_size_lat = span_lat / steps_lat;

    const result = Array.from({ length: steps_lon }, (_, i) => {
        return Array.from({ length: steps_lat }, (_, j) => {
            return [min_lon + i * step_size_lon, min_lat + j * step_size_lat];
        });
    });
    result.steps_lon = steps_lon;
    result.steps_lat = steps_lat;
    result.step_size_lon = step_size_lon;
    result.step_size_lat = step_size_lat;
    return result;
}

/**
 * Cividis colorscale
 * @param {number} t - value between 0 and 1
 * @returns {String} the color.
 */
function cividis(t) {
    t = Math.max(0, Math.min(1, t));
    return "rgb(" + Math.max(0, Math.min(255, Math.round(-4.54 - t * (35.34 - t * (2381.73 - t * (6402.7 - t * (7024.72 - t * 2710.57))))))) + ", " + Math.max(0, Math.min(255, Math.round(32.49 + t * (170.73 + t * (52.82 - t * (131.46 - t * (176.58 - t * 67.37))))))) + ", " + Math.max(0, Math.min(255, Math.round(81.24 + t * (442.36 - t * (2482.43 - t * (6167.24 - t * (6614.94 - t * 2475.67))))))) + ")";
}

/**
 * @private
 * Colorscale
 * @param {number} t - value between 0 and 1
 * @returns {Function} the color.
 */
function ramp(range) {
    var n = range.length;
    return function (t) {
        return range[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
    };
}

/**
 * @private
 */
function colors(specifier) {
    var n = (specifier.length / 6) | 0,
        colors = new Array(n),
        i = 0;
    while (i < n) colors[i] = "#" + specifier.slice(i * 6, ++i * 6);
    return colors;
}

/**
 * Viridis colorscale.
 * @param {number} t - value between 0 and 1.
 * @returns {String} the color.
 */
const viridis = ramp(colors("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));
/**
 * Magma colorscale.
 * @param {number} t - value between 0 and 1.
 * @returns {String} the color.
 */
const magma = ramp(colors("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf"));

/**
 * Inferno colorscale.
 * @param {number} t - value between 0 and 1.
 * @returns {String} the color.
 */
const inferno = ramp(colors("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4"));

/**
 * Plasma colorscale.
 * @param {number} t - value between 0 and 1.
 * @returns {String} the color.
 */
const plasma = ramp(colors("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));



function drawGermany(two, lon_scale, lat_scale) {
    for (const f of germany.features) {
        f.geometry.coordinates.forEach((polygons) => {
            polygons.forEach((polygon) => {
                const anchors = [];
                polygon.forEach(([lon, lat]) => {
                    anchors.push(new Two.Anchor(lon_scale(lon), drawingArea.height - lat_scale(lat)));
                });
                const path = two.makePath(anchors);
                path.noFill();
            });
        });
    }
}

function IDW(data, grid) {
    const p = 4;
    const values = [];
    for (let i = 0; i < grid.steps_lon; ++i) {
        for (let j = 0; j < grid.steps_lat; ++j) {
            let [g_lon, g_lat] = grid[i][j];
            let nominator = 0;
            let denominator = 0;
            for (const sensor of data) {
                const { lon, lat } = sensor;
                const value = sensor[property];
                const weight = Math.pow(Math.pow(lon - g_lon, p) + Math.pow(lat - g_lat, p), 1 / p);
                nominator += value / weight;
                denominator += 1 / weight;
            }
            grid[i][j].value = nominator / denominator;
            values.push(grid[i][j].value);
        }
    }
    return { grid, values };
}


//make sure that everything is loaded and all functions are ready to call before running framework
window.onload = start;
