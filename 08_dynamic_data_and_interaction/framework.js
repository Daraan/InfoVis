"use strict";

let metaInfo;
let main;

let k_neighbors_Ex8 = false;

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

    const slider_container = document.createElement("div");
    slider_container.style.fontFamily = "sans-serif";
    slider_container.style.margin = "0.5rem auto 0.5rem auto";
    slider_container.style.textAlign = "center";
    const slider_label = document.createElement("label");
    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = 1;
    slider.max = 15;
    slider.step = 1;
    slider.setAttribute("value", 1);
    slider_label.appendChild(slider);
    const slider_desc = document.createElement("span");
    slider_desc.innerHTML = "find the 1 nearest neighbor!";
    slider_label.appendChild(slider_desc);
    slider_container.appendChild(slider_label)
    main.appendChild(slider_container);
    slider.addEventListener("change", function () {
        k_neighbors_Ex8 = this.value;
        if (k_neighbors_Ex8 > 1) {
            slider_desc.innerText = `find the ${k_neighbors_Ex8} nearest neighbors!`;
        } else {
            slider_desc.innerText = "find the 1 nearest neighbor!";
        }
    });

    const drawingArea = document.createElement("div");
    drawingArea.id = "mainCanvas";
    drawingArea.style.width = "900px";
    drawingArea.style.height = "600px";
    drawingArea.style.margin = "4rem auto";
    main.appendChild(drawingArea);

    return drawingArea;
}

function start() {
    if (document.getElementById("mainCanvas")) return; //already initialized

    const drawingArea = initPage();

    const params = {
        width: 900,
        height: 600,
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
    res.rkiCw43CasesPerAge = [3181, 7302, 14298, 11689, 10689, 11677, 5975, 3259, 2827 + 816 + 26];
    res.rkiCw39To43CasesPerAge = [
        [688, 1625, 3013, 2300, 1750, 1855, 835, 498, 330 + 91 + 3],
        [749, 2020, 3465, 2657, 2228, 2291, 1119, 648, 478 + 112 + 4],
        [1141, 3184, 5461, 4177, 3880, 4105, 1951, 1091, 773 + 178 + 6],
        [1850, 4579, 8798, 6934, 5976, 6528, 3391, 1819, 1406 + 409 + 12],
        [3181, 7302, 14298, 11689, 10689, 11677, 5975, 3259, 2827 + 816 + 26],
    ];
    res.dataEx2 = [37.21430143475807, 62.233323102630955, 28.668206927065476, 34.209128929399554, 22.982641709962287, 25.19472649566502, 34.56830590056362, 27.64501257810832, 59.294430533807024, 64.33813497325472, 15.039249823847015, 23.46072562750231, 29.82139031898606, 13.730349009174791, 58.567658785950044, 61.377768049175174, 61.980581942591606, 65.66713614789734, 63.19510501038992, 11.653398604591441, 17.503598089604033, 33.36772009387804, 26.7252763359257, 27.788752537697317, 26.919410690342808, 67.9665746069016, 57.85386299671469, 63.07863474350533, 34.4491872387295, 28.771671507983875, 62.19858451639545, 56.66786665086601, 23.121120958995146, 66.93012181112135, 84.99744952481859, 33.21043355239498, 67.65802124165484, 73.85045870056392, 26.312707248880297, 18.505417732724684, 33.993955074234435, 24.303795536039488, 23.833606615488033, 14.432811940267262, 58.5388736449153, 58.346459117925065, 70.32462653177193, 26.189675187003008, 71.82259588562314, 21.56100111574488, 32.424632573130054, 20.420347877872686, 73.64787273919744, 29.93299295597167, 13.8336566670584, 76.52835872995317, 25.859124881091944, 73.62979614697082, 22.685019980265274, 22.891938720238123, 61.67777945040472, 20.85873516139987, 64.34697194898264, 76.80490205706062, 71.06111521121295, 19.36077328229625, 69.0917359507459, 71.58946698015565, 66.2450860500194, 58.455449695330984, 16.858594026936796, 35.072385288344165, 61.25765616010938, 63.74539080913771, 24.172405850075954, 28.20089708343642, 27.81863067964751, 71.12741873054654, 16.202446068568754, 66.3377830366186, 18.8562923329967, 65.71556133998719, 28.08372942863721, 33.60091942782479, 65.82637879255809, 63.227052555042945, 24.6026400003894, 74.80791772361893, 62.92713147491265, 61.605330515097144, 32.13510670990663, 20.67827278771878, 62.953858022080695, 16.622475394694202, 19.75384104477498, 27.49846793114809, 72.39362262657565, 73.42431309879804, 72.60231350571583, 15.349962858504643, 20.600979520244202, 31.022156087427, 19.179450388687396, 63.25078966318435, 19.627855563765454, 69.79149148384836, 74.05829193657124, 14.802128047937668, 64.51530223045073, 24.59054038940043, 27.05319928593646, 25.64998898589086, 32.648842146867345, 65.6715818014715, 19.993626084076443, 7.802620797189961, 19.629298222961417, 22.013870827146608, 31.745173576453666, 17.710174222033455, 59.93037999372636, 16.209032786873337, 33.631843815875925, 64.5995131831184, 13.855648244368298, 23.64494899776225, 66.99757809286817, 66.40214470494317, 11.821630630484629, 63.768439149347806, 23.206574109079284, 16.905108451380947, 22.08640788686008, 76.3307085751784, 63.98798068003076, 25.879405045196194, 21.38370673499248, 67.03075503506832, 34.44958685898965, 27.82338947531386, 59.5084490759732, 31.545537857295635, 65.59989737290047, 71.22204634714845, 12.8490191839568, 25.627572738216806, 70.78596340525324, 18.51032970936263, 73.07116657078446, 33.1347043156084, 66.29826283789149, 65.10700492074024, 76.39984979040355, 22.505167927483363, 25.63194206266558, 70.58995839133524, 14.53757814053996, 24.705424039302393, 77.70532616648119, 27.303227232394455, 19.167129740463338, 22.511830576741264, 66.92661714435067, 69.97182924983468, 42.464970025590105, 30.828745396143688, 18.086519818264314, 20.039897238667486, 67.30837070610716, 22.828581614537992, 20.878294889119548, 70.33046831612059, 66.11748055329572, 25.400315769778565, 60.89926789219817, 65.17615499617389, 63.93239012220511, 70.1610094453536, 62.09723754152883, 78.31407610186498, 63.56740160204816, 25.987571420218778, 34.0395987119314, 71.69968534409557, 35.23573516926301, 25.13163628360819, 21.85277617225836, 25.67970333945123, 66.34194275993092, 21.268652738710603, 30.310176981524855, 28.103688322967972, 22.794391833014245, 34.4041448781083, 20.82847901073901, 20.244120488297074, 69.42391772145241, 32.971078677139204, 24.476045841175775, 33.26743318537904, 59.76564514322669, 22.832758906132334, 69.81819487838075, 23.498992630251585, 54.87110797195006, 75.40248914655936, 76.90517914336922, 22.937208235685077, 66.40508929738121, 34.16981955871845, 27.73950732188777, 20.217176084952783, 63.82280979779486, 65.68146784768372, 22.69238373263495, 15.40621810179073, 18.93168579154988, 65.19564588685671, 25.161168077525033, 17.896238940390422, 20.93781006343656, 21.70691129177589, 32.93088188068396, 70.50132264863828, 33.33873675678169, 70.95720948884474, 21.845159967225257, 23.319614684349165, 34.1315024324439, 67.80330066935254, 61.15309735414908, 19.22943269420421, 14.60387304522917, 61.94655916944301, 23.916219641317152, 24.94872481789312, 26.448786952615805, 69.82954994346957, 9.296756696084095, 21.44245366092988, 60.37443149068077, 65.5030689332527, 17.264063751441444, 17.28342185813964, 30.989031944493274, 32.64479672184187, 20.41537877676717, 59.61875800073274, 31.135878906637632, 26.74899187362579, 24.872222861299, 21.725880165860406, 69.99459515055854, 60.47745165532458, 25.58229098154859, 25.69389120418131, 73.0145055338876, 33.83551917596283, 21.89652457390556, 71.96159628750783, 62.18534035575594, 35.766096616827035, 14.832387597910385, 22.309254341764735, 11.416566010951264, 21.479231418081817, 25.680061334784043, 59.3250223345112, 22.669565770469777, 33.903091620231415, 26.09453812619861, 72.20998187081562, 69.82412029828926, 24.681993607275885, 19.69438771031639, 22.851223350104828, 73.86514340419114, 27.23302883995711, 34.13710207231507, 57.17541091866198, 73.62803170298145, 58.4169574289796, 22.752671353498474, 23.20724436572447, 26.227701933358432, 70.16311127111959, 67.24687987579087, 65.87441140012473, 8.093387738888403, 26.343010803395515, 65.39334712005382, 22.44446872055397, 21.753385197054204, 70.42214126230066, 15.027877990488367, 26.250537176968912, 19.88011785979881, 39.47229228103866, 31.459472375466156, 16.221343430788874, 74.87384843180361, 34.80317144262204, 12.872799752764854, 35.49930935079596, 19.4768701969942, 63.76469286128907, 16.21551469519577, 68.00870053491727, 21.15142310788755, 34.01060776909249, 12.976834727643663, 25.396753232648965, 19.286463645161714, 72.8362667254759, 23.50975565619529, 58.12059708784517, 60.905087075065865, 66.33809307296387, 22.705274523822688, 71.90354321307585, 9.857268572733464, 24.64913608089667, 25.057709873603798, 32.29120896674832, 23.00339161673746, 58.96660450453696, 25.848112389777082, 70.97272468167819, 62.640377998809264, 70.27354054071753, 24.211755924794407, 23.706343934981888, 59.22208584557607, 59.82147815971135, 34.23868536251315, 27.816088683617178, 27.730601598194575, 32.42817490572038, 34.56076887163092, 18.312125807709403, 34.19557120260866, 69.16469446697701, 21.69684366636738, 26.091783395674522, 62.10811115790709, 23.929105896454697, 31.24661034776607, 22.94189463482166, 63.1183304743893, 66.61125380820562, 33.64614921168743, 25.763235260525626, 32.66681046597928, 61.865418324118316, 72.3113960462291, 61.23370463360978, 28.695174438607214, 75.83277238627221, 62.27688230126723, 20.268562537349293, 56.71788632995667, 61.467198381819095, 19.57434583455812, 75.86119694114763, 22.614823054894824, 69.1262810749363, 15.009889853563719, 34.39899158396357, 59.55384558252363, 22.389162487324207, 66.30151883314717, 66.27408949395438, 27.838381861456423, 63.60384746063722, 60.73773299968454, 72.5242970256822, 19.1320788367429, 59.812639815394874, 21.863486322651674, 16.25548741930685, 22.35077577110076, 24.383711007630296, 65.30645597940402, 61.4968326276011, 31.37619228710025, 19.22214440487797, 76.59722729405973, 14.3789163721682, 21.38246401341766, 70.13372002386687, 11.855810938021751, 13.237473243162627, 68.10942287974513, 63.78610345797263, 23.654485071502148, 69.14205081005467, 70.15973900122438, 64.6129399659502, 33.918976523721945, 30.80164430045262, 26.38345130402115, 32.52169750553003, 60.39749525311477, 61.90818218614319, 26.770522524249753, 66.96558173495485, 68.68146262297486, 62.899545607258915, 22.661984999613978, 28.53514775370753, 19.7706339026141, 62.27169917790094, 19.78159882903186, 22.885648610306802, 34.209464603360715, 24.31904096367751, 58.97735044584557, 33.72827093089787, 17.841991271138188, 27.345839315254405, 63.56702272145098, 33.497455543211785, 23.24563268599325, 21.151376209523708, 34.498037932565154, 67.39892135660003, 24.752838483444734, 27.936138500510424, 25.334023714963994, 62.148421137589374, 27.5692941435149, 64.2647018068819, 24.624082111614428, 18.031025351501984, 24.034017093827554, 74.00390627510626, 29.803889080561003, 21.26765893319143, 61.9933793125907, 33.47554337732023, 19.340641292396874, 34.16738745710259, 21.37802591440044, 24.32448642299835, 29.876031273646273, 34.097394000249466, 22.41385180636172, 31.106795462617967, 63.25564863660296, 77.56304435142606, 25.018868304249995, 56.927398640536396, 62.396825783653824, 22.371864651711945, 28.3043518396145, 75.63989538170146, 24.208034257887658, 26.709365664409543, 33.10452822023682, 33.843032440683956, 28.858800793294762, 25.94338161943, 28.76289290096954, 29.307830831120114, 23.78901975982738, 64.18098755356796, 21.22920242547085, 71.32863511023098, 17.375410632974187, 65.04804423089827, 68.93965793678998, 21.478331915739002, 69.08874123425895, 24.783372680465554, 20.56219119697934, 61.02887975024374, 67.93885486915146];

    res.dataEx3 = {
        name: "root",
        children: [
            {
                name: "A",
                children: [
                    {
                        name: "A1",
                        children: [
                            { name: "A1-I", weight: 4 },
                            { name: "A1-II", weight: 2 },
                            { name: "A1-III", weight: 3 },
                            {
                                name: "A1-IV",
                                children: [
                                    { name: "A1-IV-I", weight: 0.5 },
                                    { name: "A1-IV-II", weight: 0.5 },
                                ],
                            },
                        ],
                    },
                    {
                        name: "A2",
                        children: [
                            { name: "A2-I", weight: 6 },
                            { name: "A2-II", weight: 3 },
                        ],
                    },
                    { name: "A3", weight: 5 },
                ],
            },
            {
                name: "B",
                children: [
                    {
                        name: "B1",
                        children: [
                            { name: "B1-I", weight: 1 },
                            { name: "B1-II", weight: 2 },
                        ],
                    },
                    {
                        name: "B2",
                        children: [
                            {
                                name: "B2-I",
                                children: [
                                    { name: "B2-I-I", weight: 1.5 },
                                    { name: "B2-I-II", weight: 0.5 },
                                    { name: "B2-I-III", weight: 0.25 },
                                    { name: "B2-I-IV", weight: 0.25 },
                                    { name: "B2-I-V", weight: 0.25 },
                                    { name: "B2-I-VI", weight: 0.25 },
                                ],
                            },
                            { name: "B2-II", weight: 1 },
                            { name: "B2-III", weight: 1 },
                            { name: "B2-IV", weight: 1 },
                            { name: "B2-V", weight: 1 },
                            { name: "B2-VI", weight: 1 },
                        ],
                    },
                    { name: "B3", weight: 1 },
                    { name: "B4", weight: 2 },
                ],
            },
            { name: "C", weight: 8 },
        ],
    };

    res.dataEx4 = {
        nodes: [
            {
                nodeID: 1,
                position: new Two.Vector(300, 300),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 2,
                position: new Two.Vector(300, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 3,
                position: new Two.Vector(300, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 4,
                position: new Two.Vector(290, 290),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 5,
                position: new Two.Vector(310, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 6,
                position: new Two.Vector(330, 330),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 7,
                position: new Two.Vector(330, 340),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 8,
                position: new Two.Vector(340, 340),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 9,
                position: new Two.Vector(340, 330),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
            {
                nodeID: 10,
                position: new Two.Vector(340, 350),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: [],
            },
        ],
    };
    res.dataEx4.nodes[0].adjacentNodes.push(res.dataEx4.nodes[1]);
    res.dataEx4.nodes[0].adjacentNodes.push(res.dataEx4.nodes[2]);
    res.dataEx4.nodes[0].adjacentNodes.push(res.dataEx4.nodes[3]);
    res.dataEx4.nodes[0].adjacentNodes.push(res.dataEx4.nodes[4]);
    res.dataEx4.nodes[1].adjacentNodes.push(res.dataEx4.nodes[0]);
    res.dataEx4.nodes[1].adjacentNodes.push(res.dataEx4.nodes[4]);
    res.dataEx4.nodes[1].adjacentNodes.push(res.dataEx4.nodes[5]);
    res.dataEx4.nodes[1].adjacentNodes.push(res.dataEx4.nodes[9]);
    res.dataEx4.nodes[2].adjacentNodes.push(res.dataEx4.nodes[0]);
    res.dataEx4.nodes[2].adjacentNodes.push(res.dataEx4.nodes[3]);
    res.dataEx4.nodes[3].adjacentNodes.push(res.dataEx4.nodes[0]);
    res.dataEx4.nodes[3].adjacentNodes.push(res.dataEx4.nodes[2]);
    res.dataEx4.nodes[4].adjacentNodes.push(res.dataEx4.nodes[0]);
    res.dataEx4.nodes[4].adjacentNodes.push(res.dataEx4.nodes[5]);
    res.dataEx4.nodes[5].adjacentNodes.push(res.dataEx4.nodes[6]);
    res.dataEx4.nodes[5].adjacentNodes.push(res.dataEx4.nodes[4]);
    res.dataEx4.nodes[6].adjacentNodes.push(res.dataEx4.nodes[5]);
    res.dataEx4.nodes[6].adjacentNodes.push(res.dataEx4.nodes[7]);
    res.dataEx4.nodes[6].adjacentNodes.push(res.dataEx4.nodes[8]);
    res.dataEx4.nodes[6].adjacentNodes.push(res.dataEx4.nodes[9]);
    res.dataEx4.nodes[7].adjacentNodes.push(res.dataEx4.nodes[6]);
    res.dataEx4.nodes[8].adjacentNodes.push(res.dataEx4.nodes[6]);
    res.dataEx4.nodes[9].adjacentNodes.push(res.dataEx4.nodes[6]);
    res.dataEx4.nodes[9].adjacentNodes.push(res.dataEx4.nodes[1]);

    res.dataEx7 = {};
    res.dataEx7.values = [
        [5.1, 3.5, 1.4, 0.2],
        [4.9, 3, 1.4, 0.2],
        [4.7, 3.2, 1.3, 0.2],
        [4.6, 3.1, 1.5, 0.2],
        [5, 3.6, 1.4, 0.2],
        [5.4, 3.9, 1.7, 0.4],
        [4.6, 3.4, 1.4, 0.3],
        [5, 3.4, 1.5, 0.2],
        [4.4, 2.9, 1.4, 0.2],
        [4.9, 3.1, 1.5, 0.1],
        [5.4, 3.7, 1.5, 0.2],
        [4.8, 3.4, 1.6, 0.2],
        [4.8, 3, 1.4, 0.1],
        [4.3, 3, 1.1, 0.1],
        [5.8, 4, 1.2, 0.2],
        [5.7, 4.4, 1.5, 0.4],
        [5.4, 3.9, 1.3, 0.4],
        [5.1, 3.5, 1.4, 0.3],
        [5.7, 3.8, 1.7, 0.3],
        [5.1, 3.8, 1.5, 0.3],
        [5.4, 3.4, 1.7, 0.2],
        [5.1, 3.7, 1.5, 0.4],
        [4.6, 3.6, 1, 0.2],
        [5.1, 3.3, 1.7, 0.5],
        [4.8, 3.4, 1.9, 0.2],
        [5, 3, 1.6, 0.2],
        [5, 3.4, 1.6, 0.4],
        [5.2, 3.5, 1.5, 0.2],
        [5.2, 3.4, 1.4, 0.2],
        [4.7, 3.2, 1.6, 0.2],
        [4.8, 3.1, 1.6, 0.2],
        [5.4, 3.4, 1.5, 0.4],
        [5.2, 4.1, 1.5, 0.1],
        [5.5, 4.2, 1.4, 0.2],
        [4.9, 3.1, 1.5, 0.1],
        [5, 3.2, 1.2, 0.2],
        [5.5, 3.5, 1.3, 0.2],
        [4.9, 3.1, 1.5, 0.1],
        [4.4, 3, 1.3, 0.2],
        [5.1, 3.4, 1.5, 0.2],
        [5, 3.5, 1.3, 0.3],
        [4.5, 2.3, 1.3, 0.3],
        [4.4, 3.2, 1.3, 0.2],
        [5, 3.5, 1.6, 0.6],
        [5.1, 3.8, 1.9, 0.4],
        [4.8, 3, 1.4, 0.3],
        [5.1, 3.8, 1.6, 0.2],
        [4.6, 3.2, 1.4, 0.2],
        [5.3, 3.7, 1.5, 0.2],
        [5, 3.3, 1.4, 0.2],
        [7, 3.2, 4.7, 1.4],
        [6.4, 3.2, 4.5, 1.5],
        [6.9, 3.1, 4.9, 1.5],
        [5.5, 2.3, 4, 1.3],
        [6.5, 2.8, 4.6, 1.5],
        [5.7, 2.8, 4.5, 1.3],
        [6.3, 3.3, 4.7, 1.6],
        [4.9, 2.4, 3.3, 1],
        [6.6, 2.9, 4.6, 1.3],
        [5.2, 2.7, 3.9, 1.4],
        [5, 2, 3.5, 1],
        [5.9, 3, 4.2, 1.5],
        [6, 2.2, 4, 1],
        [6.1, 2.9, 4.7, 1.4],
        [5.6, 2.9, 3.6, 1.3],
        [6.7, 3.1, 4.4, 1.4],
        [5.6, 3, 4.5, 1.5],
        [5.8, 2.7, 4.1, 1],
        [6.2, 2.2, 4.5, 1.5],
        [5.6, 2.5, 3.9, 1.1],
        [5.9, 3.2, 4.8, 1.8],
        [6.1, 2.8, 4, 1.3],
        [6.3, 2.5, 4.9, 1.5],
        [6.1, 2.8, 4.7, 1.2],
        [6.4, 2.9, 4.3, 1.3],
        [6.6, 3, 4.4, 1.4],
        [6.8, 2.8, 4.8, 1.4],
        [6.7, 3, 5, 1.7],
        [6, 2.9, 4.5, 1.5],
        [5.7, 2.6, 3.5, 1],
        [5.5, 2.4, 3.8, 1.1],
        [5.5, 2.4, 3.7, 1],
        [5.8, 2.7, 3.9, 1.2],
        [6, 2.7, 5.1, 1.6],
        [5.4, 3, 4.5, 1.5],
        [6, 3.4, 4.5, 1.6],
        [6.7, 3.1, 4.7, 1.5],
        [6.3, 2.3, 4.4, 1.3],
        [5.6, 3, 4.1, 1.3],
        [5.5, 2.5, 4, 1.3],
        [5.5, 2.6, 4.4, 1.2],
        [6.1, 3, 4.6, 1.4],
        [5.8, 2.6, 4, 1.2],
        [5, 2.3, 3.3, 1],
        [5.6, 2.7, 4.2, 1.3],
        [5.7, 3, 4.2, 1.2],
        [5.7, 2.9, 4.2, 1.3],
        [6.2, 2.9, 4.3, 1.3],
        [5.1, 2.5, 3, 1.1],
        [5.7, 2.8, 4.1, 1.3],
        [6.3, 3.3, 6, 2.5],
        [5.8, 2.7, 5.1, 1.9],
        [7.1, 3, 5.9, 2.1],
        [6.3, 2.9, 5.6, 1.8],
        [6.5, 3, 5.8, 2.2],
        [7.6, 3, 6.6, 2.1],
        [4.9, 2.5, 4.5, 1.7],
        [7.3, 2.9, 6.3, 1.8],
        [6.7, 2.5, 5.8, 1.8],
        [7.2, 3.6, 6.1, 2.5],
        [6.5, 3.2, 5.1, 2],
        [6.4, 2.7, 5.3, 1.9],
        [6.8, 3, 5.5, 2.1],
        [5.7, 2.5, 5, 2],
        [5.8, 2.8, 5.1, 2.4],
        [6.4, 3.2, 5.3, 2.3],
        [6.5, 3, 5.5, 1.8],
        [7.7, 3.8, 6.7, 2.2],
        [7.7, 2.6, 6.9, 2.3],
        [6, 2.2, 5, 1.5],
        [6.9, 3.2, 5.7, 2.3],
        [5.6, 2.8, 4.9, 2],
        [7.7, 2.8, 6.7, 2],
        [6.3, 2.7, 4.9, 1.8],
        [6.7, 3.3, 5.7, 2.1],
        [7.2, 3.2, 6, 1.8],
        [6.2, 2.8, 4.8, 1.8],
        [6.1, 3, 4.9, 1.8],
        [6.4, 2.8, 5.6, 2.1],
        [7.2, 3, 5.8, 1.6],
        [7.4, 2.8, 6.1, 1.9],
        [7.9, 3.8, 6.4, 2],
        [6.4, 2.8, 5.6, 2.2],
        [6.3, 2.8, 5.1, 1.5],
        [6.1, 2.6, 5.6, 1.4],
        [7.7, 3, 6.1, 2.3],
        [6.3, 3.4, 5.6, 2.4],
        [6.4, 3.1, 5.5, 1.8],
        [6, 3, 4.8, 1.8],
        [6.9, 3.1, 5.4, 2.1],
        [6.7, 3.1, 5.6, 2.4],
        [6.9, 3.1, 5.1, 2.3],
        [5.8, 2.7, 5.1, 1.9],
        [6.8, 3.2, 5.9, 2.3],
        [6.7, 3.3, 5.7, 2.5],
        [6.7, 3, 5.2, 2.3],
        [6.3, 2.5, 5, 1.9],
        [6.5, 3, 5.2, 2],
        [6.2, 3.4, 5.4, 2.3],
        [5.9, 3, 5.1, 1.8],
    ];
    res.dataEx7.species = ["Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-setosa", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-versicolor", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica", "Iris-virginica"];
    res.dataEx8 = [
        [-2.8271359770228788, -5.641353983648988],
        [-2.7959524861106577, -5.145196107655695],
        [-2.621523562151665, -5.177399463207037],
        [-2.764905904327037, -5.0036203097400636],
        [-2.7827501203011415, -5.648667166082425],
        [-3.2314457414415263, -6.062522617638767],
        [-2.6904524196314767, -5.232632288463405],
        [-2.8848611086827325, -5.485151820866483],
        [-2.623384536100189, -4.743946956228451],
        [-2.8374984150740734, -5.208060837995306],
        [-3.004816313038428, -5.966683331992903],
        [-2.898200383620849, -5.3362628405174135],
        [-2.72390912570289, -5.087012656581732],
        [-2.2861426552128292, -4.811463654473625],
        [-2.8677998858475693, -6.500945815172722],
        [-3.127473779111412, -6.659490469833295],
        [-2.888816899379453, -6.132830580376634],
        [-2.8630203696419456, -5.633881439890649],
        [-3.312265141121599, -6.193993968628272],
        [-2.9239969133583554, -5.835211981003397],
        [-3.2008114008685737, -5.712621818826754],
        [-2.9681081949104584, -5.754770259979321],
        [-2.295485407084264, -5.456351149491087],
        [-3.208214564292707, -5.420267025789096],
        [-3.1551720151674036, -5.283531868464013],
        [-3.0034258749303957, -5.175698121119064],
        [-3.042287104436385, -5.452629742665339],
        [-2.9489521553270985, -5.689432987796823],
        [-2.871521833744616, -5.634040801215552],
        [-2.87849519369822, -5.124668491153637],
        [-2.9228810504199574, -5.1173553087201995],
        [-3.1012657650756705, -5.73283071267901],
        [-2.8637064291098144, -6.134720595149589],
        [-2.91418362564643, -6.41476220383836],
        [-2.8374984150740734, -5.208060837995306],
        [-2.6443432550022496, -5.391944438388407],
        [-2.886114637662165, -5.92155495366266],
        [-2.8374984150740734, -5.208060837995306],
        [-2.5295004366516345, -4.834493124178656],
        [-2.9210200764714336, -5.550807815698783],
        [-2.7412041913377263, -5.585802435742815],
        [-2.6591320195906554, -4.381892334392452],
        [-2.513046658785562, -4.980431478710132],
        [-3.105829000741482, -5.5106538324144],
        [-3.302510148039496, -5.75743147450719],
        [-2.7956779109410235, -5.072067569065055],
        [-2.9737697312548073, -5.825107534077269],
        [-2.671021804878482, -5.094166477690267],
        [-2.968657345249727, -5.901027337160602],
        [-2.80743078710025, -5.429759634285211],
        [-6.796137690248216, -6.000199135978034],
        [-6.443753855104039, -5.633944604594821],
        [-6.975404425042655, -5.818947438752723],
        [-5.69231030758733, -4.489148096651477],
        [-6.598477589140403, -5.390146899679704],
        [-6.151779851077143, -4.897421019222435],
        [-6.606566812032406, -5.598631261900985],
        [-4.759875960456259, -4.31363787098969],
        [-6.554640882757934, -5.5437171592944186],
        [-5.501153030592629, -4.5941612681436546],
        [-5.000256905008141, -4.052263175390106],
        [-6.022441162480051, -5.212457247955238],
        [-5.773678857606671, -4.766876524822262],
        [-6.495387646949014, -5.190387650690107],
        [-5.33647909971574, -5.0629271178160735],
        [-6.438916044268593, -5.782992946268792],
        [-6.170935890660504, -4.962758291404934],
        [-5.745883687879606, -4.9828334308018825],
        [-6.453704808856999, -4.772940842272837],
        [-5.554589501756307, -4.733264524216398],
        [-6.627583825564289, -5.2305160271048985],
        [-5.868129669654355, -5.247929951973975],
        [-6.807811951908665, -4.987196406164486],
        [-6.431845750643917, -5.132363560941046],
        [-6.225351315633977, -5.4651361416832165],
        [-6.410983965412928, -5.644367774170752],
        [-6.8423845209184755, -5.559433446566011],
        [-7.0687393741519395, -5.582144193621237],
        [-6.323798650748344, -5.152413093468401],
        [-5.2040083459308315, -4.949670202810644],
        [-5.441000212385123, -4.612216342802825],
        [-5.319458609250538, -4.637265877245631],
        [-5.646338052086702, -5.003042324654138],
        [-6.890080084326592, -4.893540251071785],
        [-6.0986179550831014, -4.831446301740331],
        [-6.31854859870223, -5.509786436038752],
        [-6.731772068434216, -5.722789430457054],
        [-6.324210891959011, -4.94408809257202],
        [-5.756538263360295, -5.048011341659477],
        [-5.6758565297212575, -4.6350864511829535],
        [-5.974374090231228, -4.645220209469162],
        [-6.401503547500459, -5.280933818640312],
        [-5.740222151535257, -4.912496156703934],
        [-4.804261817177995, -4.306324688556253],
        [-5.866876140674923, -4.8115268191777965],
        [-5.842470049045448, -5.103562889565651],
        [-5.886581330597552, -5.023121168541574],
        [-6.153033380056574, -5.333824152018614],
        [-4.6028797681731355, -4.563177466215093],
        [-5.8091510090150695, -4.9677289819603025],
        [-8.043070082305745, -5.302877489177869],
        [-6.925415326606391, -4.739810630132167],
        [-8.127827710422677, -5.656685081756888],
        [-7.482158047642349, -5.133616549161155],
        [-7.861101085794019, -5.272853559689208],
        [-8.90822302297481, -5.861926121127126],
        [-6.03072634604291, -4.123375353733457],
        [-8.443348199137988, -5.6671375626929015],
        [-7.831015895560334, -5.069209838058476],
        [-8.429477336120465, -6.0951119837813295],
        [-7.173278049081184, -5.55677593652863],
        [-7.313683554369634, -5.098592617757042],
        [-7.6767219649945, -5.53002505999785],
        [-6.85593731878731, -4.538320727694518],
        [-7.0966104007686885, -4.775417088606213],
        [-7.41608668018072, -5.433548329052379],
        [-7.460591883771196, -5.355474706775962],
        [-9.000108482433808, -6.4862859996425275],
        [-9.306029963280345, -5.568029347326398],
        [-6.809672925857188, -4.553743899185901],
        [-7.939510361186298, -5.691520340476019],
        [-6.7094404736839826, -4.709149255343897],
        [-9.010608586526036, -5.7715393145018234],
        [-6.899011351899793, -5.110717129420946],
        [-7.787196751437727, -5.648122615593829],
        [-8.125536933003623, -5.873120071711214],
        [-6.768968284662536, -5.13560730253885],
        [-6.802012749523282, -5.198312671553557],
        [-7.634197082221287, -5.103885735452702],
        [-7.898907504600525, -5.777280786065349],
        [-8.352304027447756, -5.687505817870059],
        [-8.743686001226523, -6.685274048877207],
        [-7.670081474840353, -5.0964131916943645],
        [-6.954445706140593, -5.170949956592767],
        [-7.290983208387788, -4.813287202732692],
        [-8.587864723424053, -6.000521981865084],
        [-7.656329958691569, -5.453627172939814],
        [-7.4162060270494585, -5.362787889209399],
        [-6.680196571219063, -5.150233667405723],
        [-7.618996833334648, -5.686227222780357],
        [-7.825646496645482, -5.497343620471805],
        [-7.433793987026225, -5.724013107317082],
        [-6.925415326606391, -4.739810630132167],
        [-8.074665814428636, -5.590710364274782],
        [-7.930734321913993, -5.618232440560475],
        [-7.455360150897378, -5.502154949702273],
        [-7.0370067329004495, -4.939729240446665],
        [-7.275389037462776, -5.393260591312686],
        [-7.412972177252764, -5.430597703234785],
        [-6.901009234976916, -5.031846700520021],
    ];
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
    width: 900,
    height: 900,
};

// optimal pairwise distance
const l = Math.sqrt((drawingArea.width * drawingArea.height) / getData().dataEx4.nodes.length);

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

    const x_scale = scale([min_x, max_x], [10, drawingArea.width - 10]);
    const y_scale = scale([min_y, max_y], [-150, drawingArea.height - 150]);

    return data.map(([x, y]) => [x_scale(x), y_scale(y)].map(Math.round));
}

//make sure that everything is loaded and all functions are ready to call before running framework
window.onload = start;
