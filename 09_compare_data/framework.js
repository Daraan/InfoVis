"use strict";

let metaInfo;

function initPage() {
    //populate page with required elements, e.g., header for title and drawing area

    const main = document.getElementById("main");

    metaInfo = getTutorialInfo(); //should be provided in app.js
    if (!metaInfo)
        metaInfo = { groupNames: "ERROR", exerciseNum: "ERROR" };




    const groupBlock = document.createElement("h2");
    groupBlock.style.fontFamily = "sans-serif";
    groupBlock.style.margin = "1rem auto";
    groupBlock.style.textAlign = "center";
    groupBlock.style.color = "gray";
    groupBlock.textContent = metaInfo.groupNames;
    main.appendChild(groupBlock);

    const drawingArea = document.createElement("div");
    drawingArea.id = "mainCanvas";
    drawingArea.style.width = "900px";
    drawingArea.style.height = "600px";
    drawingArea.style.margin = "4rem auto";
    main.appendChild(drawingArea);

    return drawingArea;
}

function start() {
    if (document.getElementById("mainCanvas"))
        return; //already initialized

    const drawingArea = initPage();

    const params = {
        width: 900,
        height: 600
    };

    const two = new Two(params);
    two.appendTo(drawingArea);

    //perform drawing instructions, this is defined in app.js
    draw(two);

    // render content, either once or 60 times per second for animated/changeable shapes
    if (metaInfo.isAnimated)
        two.play();
    else
        two.update();
}

function getData() {
    const res = {};
    res.rkiCw43CasesPerAge = [3181, 7302, 14298, 11689, 10689, 11677, 5975, 3259, 2827 + 816 + 26];
    res.rkiCw39To43CasesPerAge = [
        [688, 1625, 3013, 2300, 1750, 1855, 835, 498, 330 + 91 + 3],
        [749, 2020, 3465, 2657, 2228, 2291, 1119, 648, 478 + 112 + 4],
        [1141, 3184, 5461, 4177, 3880, 4105, 1951, 1091, 773 + 178 + 6],
        [1850, 4579, 8798, 6934, 5976, 6528, 3391, 1819, 1406 + 409 + 12],
        [3181, 7302, 14298, 11689, 10689, 11677, 5975, 3259, 2827 + 816 + 26]
    ];
    res.dataEx2 = [37.21430143475807, 62.233323102630955,
        28.668206927065476, 34.209128929399554, 22.982641709962287,
        25.19472649566502, 34.56830590056362, 27.64501257810832,
        59.294430533807024, 64.33813497325472, 15.039249823847015,
        23.46072562750231, 29.82139031898606, 13.730349009174791,
        58.567658785950044, 61.377768049175174, 61.980581942591606,
        65.66713614789734, 63.19510501038992, 11.653398604591441,
        17.503598089604033, 33.36772009387804, 26.7252763359257,
        27.788752537697317, 26.919410690342808, 67.9665746069016,
        57.85386299671469, 63.07863474350533, 34.4491872387295, 28.771671507983875,
        62.19858451639545, 56.66786665086601, 23.121120958995146,
        66.93012181112135, 84.99744952481859, 33.21043355239498, 67.65802124165484,
        73.85045870056392, 26.312707248880297, 18.505417732724684,
        33.993955074234435, 24.303795536039488, 23.833606615488033,
        14.432811940267262, 58.5388736449153, 58.346459117925065,
        70.32462653177193, 26.189675187003008, 71.82259588562314,
        21.56100111574488, 32.424632573130054, 20.420347877872686,
        73.64787273919744, 29.93299295597167, 13.8336566670584, 76.52835872995317,
        25.859124881091944, 73.62979614697082, 22.685019980265274,
        22.891938720238123, 61.67777945040472, 20.85873516139987,
        64.34697194898264, 76.80490205706062, 71.06111521121295, 19.36077328229625,
        69.0917359507459, 71.58946698015565, 66.2450860500194, 58.455449695330984,
        16.858594026936796, 35.072385288344165, 61.25765616010938,
        63.74539080913771, 24.172405850075954, 28.20089708343642,
        27.81863067964751, 71.12741873054654, 16.202446068568754, 66.3377830366186,
        18.8562923329967, 65.71556133998719, 28.08372942863721, 33.60091942782479,
        65.82637879255809, 63.227052555042945, 24.6026400003894, 74.80791772361893,
        62.92713147491265, 61.605330515097144, 32.13510670990663,
        20.67827278771878, 62.953858022080695, 16.622475394694202,
        19.75384104477498, 27.49846793114809, 72.39362262657565, 73.42431309879804,
        72.60231350571583, 15.349962858504643, 20.600979520244202, 31.022156087427,
        19.179450388687396, 63.25078966318435, 19.627855563765454,
        69.79149148384836, 74.05829193657124, 14.802128047937668,
        64.51530223045073, 24.59054038940043, 27.05319928593646, 25.64998898589086,
        32.648842146867345, 65.6715818014715, 19.993626084076443,
        7.802620797189961, 19.629298222961417, 22.013870827146608,
        31.745173576453666, 17.710174222033455, 59.93037999372636,
        16.209032786873337, 33.631843815875925, 64.5995131831184,
        13.855648244368298, 23.64494899776225, 66.99757809286817,
        66.40214470494317, 11.821630630484629, 63.768439149347806,
        23.206574109079284, 16.905108451380947, 22.08640788686008,
        76.3307085751784, 63.98798068003076, 25.879405045196194, 21.38370673499248,
        67.03075503506832, 34.44958685898965, 27.82338947531386, 59.5084490759732,
        31.545537857295635, 65.59989737290047, 71.22204634714845, 12.8490191839568,
        25.627572738216806, 70.78596340525324, 18.51032970936263,
        73.07116657078446, 33.1347043156084, 66.29826283789149, 65.10700492074024,
        76.39984979040355, 22.505167927483363, 25.63194206266558,
        70.58995839133524, 14.53757814053996, 24.705424039302393,
        77.70532616648119, 27.303227232394455, 19.167129740463338,
        22.511830576741264, 66.92661714435067, 69.97182924983468,
        42.464970025590105, 30.828745396143688, 18.086519818264314,
        20.039897238667486, 67.30837070610716, 22.828581614537992,
        20.878294889119548, 70.33046831612059, 66.11748055329572,
        25.400315769778565, 60.89926789219817, 65.17615499617389,
        63.93239012220511, 70.1610094453536, 62.09723754152883, 78.31407610186498,
        63.56740160204816, 25.987571420218778, 34.0395987119314, 71.69968534409557,
        35.23573516926301, 25.13163628360819, 21.85277617225836, 25.67970333945123,
        66.34194275993092, 21.268652738710603, 30.310176981524855,
        28.103688322967972, 22.794391833014245, 34.4041448781083,
        20.82847901073901, 20.244120488297074, 69.42391772145241,
        32.971078677139204, 24.476045841175775, 33.26743318537904,
        59.76564514322669, 22.832758906132334, 69.81819487838075,
        23.498992630251585, 54.87110797195006, 75.40248914655936,
        76.90517914336922, 22.937208235685077, 66.40508929738121,
        34.16981955871845, 27.73950732188777, 20.217176084952783,
        63.82280979779486, 65.68146784768372, 22.69238373263495, 15.40621810179073,
        18.93168579154988, 65.19564588685671, 25.161168077525033,
        17.896238940390422, 20.93781006343656, 21.70691129177589,
        32.93088188068396, 70.50132264863828, 33.33873675678169, 70.95720948884474,
        21.845159967225257, 23.319614684349165, 34.1315024324439,
        67.80330066935254, 61.15309735414908, 19.22943269420421, 14.60387304522917,
        61.94655916944301, 23.916219641317152, 24.94872481789312,
        26.448786952615805, 69.82954994346957, 9.296756696084095,
        21.44245366092988, 60.37443149068077, 65.5030689332527, 17.264063751441444,
        17.28342185813964, 30.989031944493274, 32.64479672184187,
        20.41537877676717, 59.61875800073274, 31.135878906637632,
        26.74899187362579, 24.872222861299, 21.725880165860406, 69.99459515055854,
        60.47745165532458, 25.58229098154859, 25.69389120418131, 73.0145055338876,
        33.83551917596283, 21.89652457390556, 71.96159628750783, 62.18534035575594,
        35.766096616827035, 14.832387597910385, 22.309254341764735,
        11.416566010951264, 21.479231418081817, 25.680061334784043,
        59.3250223345112, 22.669565770469777, 33.903091620231415,
        26.09453812619861, 72.20998187081562, 69.82412029828926,
        24.681993607275885, 19.69438771031639, 22.851223350104828,
        73.86514340419114, 27.23302883995711, 34.13710207231507, 57.17541091866198,
        73.62803170298145, 58.4169574289796, 22.752671353498474, 23.20724436572447,
        26.227701933358432, 70.16311127111959, 67.24687987579087,
        65.87441140012473, 8.093387738888403, 26.343010803395515,
        65.39334712005382, 22.44446872055397, 21.753385197054204,
        70.42214126230066, 15.027877990488367, 26.250537176968912,
        19.88011785979881, 39.47229228103866, 31.459472375466156,
        16.221343430788874, 74.87384843180361, 34.80317144262204,
        12.872799752764854, 35.49930935079596, 19.4768701969942, 63.76469286128907,
        16.21551469519577, 68.00870053491727, 21.15142310788755, 34.01060776909249,
        12.976834727643663, 25.396753232648965, 19.286463645161714,
        72.8362667254759, 23.50975565619529, 58.12059708784517, 60.905087075065865,
        66.33809307296387, 22.705274523822688, 71.90354321307585,
        9.857268572733464, 24.64913608089667, 25.057709873603798,
        32.29120896674832, 23.00339161673746, 58.96660450453696,
        25.848112389777082, 70.97272468167819, 62.640377998809264,
        70.27354054071753, 24.211755924794407, 23.706343934981888,
        59.22208584557607, 59.82147815971135, 34.23868536251315,
        27.816088683617178, 27.730601598194575, 32.42817490572038,
        34.56076887163092, 18.312125807709403, 34.19557120260866,
        69.16469446697701, 21.69684366636738, 26.091783395674522,
        62.10811115790709, 23.929105896454697, 31.24661034776607,
        22.94189463482166, 63.1183304743893, 66.61125380820562, 33.64614921168743,
        25.763235260525626, 32.66681046597928, 61.865418324118316,
        72.3113960462291, 61.23370463360978, 28.695174438607214, 75.83277238627221,
        62.27688230126723, 20.268562537349293, 56.71788632995667,
        61.467198381819095, 19.57434583455812, 75.86119694114763,
        22.614823054894824, 69.1262810749363, 15.009889853563719,
        34.39899158396357, 59.55384558252363, 22.389162487324207,
        66.30151883314717, 66.27408949395438, 27.838381861456423,
        63.60384746063722, 60.73773299968454, 72.5242970256822, 19.1320788367429,
        59.812639815394874, 21.863486322651674, 16.25548741930685,
        22.35077577110076, 24.383711007630296, 65.30645597940402, 61.4968326276011,
        31.37619228710025, 19.22214440487797, 76.59722729405973, 14.3789163721682,
        21.38246401341766, 70.13372002386687, 11.855810938021751,
        13.237473243162627, 68.10942287974513, 63.78610345797263,
        23.654485071502148, 69.14205081005467, 70.15973900122438, 64.6129399659502,
        33.918976523721945, 30.80164430045262, 26.38345130402115,
        32.52169750553003, 60.39749525311477, 61.90818218614319,
        26.770522524249753, 66.96558173495485, 68.68146262297486,
        62.899545607258915, 22.661984999613978, 28.53514775370753,
        19.7706339026141, 62.27169917790094, 19.78159882903186, 22.885648610306802,
        34.209464603360715, 24.31904096367751, 58.97735044584557,
        33.72827093089787, 17.841991271138188, 27.345839315254405,
        63.56702272145098, 33.497455543211785, 23.24563268599325,
        21.151376209523708, 34.498037932565154, 67.39892135660003,
        24.752838483444734, 27.936138500510424, 25.334023714963994,
        62.148421137589374, 27.5692941435149, 64.2647018068819, 24.624082111614428,
        18.031025351501984, 24.034017093827554, 74.00390627510626,
        29.803889080561003, 21.26765893319143, 61.9933793125907, 33.47554337732023,
        19.340641292396874, 34.16738745710259, 21.37802591440044,
        24.32448642299835, 29.876031273646273, 34.097394000249466,
        22.41385180636172, 31.106795462617967, 63.25564863660296,
        77.56304435142606, 25.018868304249995, 56.927398640536396,
        62.396825783653824, 22.371864651711945, 28.3043518396145,
        75.63989538170146, 24.208034257887658, 26.709365664409543,
        33.10452822023682, 33.843032440683956, 28.858800793294762, 25.94338161943,
        28.76289290096954, 29.307830831120114, 23.78901975982738,
        64.18098755356796, 21.22920242547085, 71.32863511023098,
        17.375410632974187, 65.04804423089827, 68.93965793678998,
        21.478331915739002, 69.08874123425895, 24.783372680465554,
        20.56219119697934, 61.02887975024374, 67.93885486915146,];

    res.dataEx4 = {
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
                                ]
                            },

                        ]
                    },
                    {
                        name: "A2",
                        children: [
                            { name: "A2-I", weight: 6 },
                            { name: "A2-II", weight: 3 },
                        ]
                    },
                    { name: "A3", weight: 5 }
                ]
            },
            {
                name: "B",
                children: [
                    {
                        name: "B1",
                        children: [
                            { name: "B1-I", weight: 1 },
                            { name: "B1-II", weight: 2 },
                        ]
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
                                ]
                            },
                            { name: "B2-II", weight: 1 },
                            { name: "B2-III", weight: 1 },
                            { name: "B2-IV", weight: 1 },
                            { name: "B2-V", weight: 1 },
                            { name: "B2-VI", weight: 1 },
                        ]
                    },
                    { name: "B3", weight: 1 },
                    { name: "B4", weight: 2 }
                ]
            },
            { name: "C", weight: 8 }
        ]
    };

    res.dataEx5 = {
        nodes: [
            {
                nodeID: 1,
                position: new Two.Vector(300, 300),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 2,
                position: new Two.Vector(300, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 3,
                position: new Two.Vector(300, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 4,
                position: new Two.Vector(290, 290),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 5,
                position: new Two.Vector(310, 310),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 6,
                position: new Two.Vector(330, 330),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 7,
                position: new Two.Vector(330, 340),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 8,
                position: new Two.Vector(340, 340),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 9,
                position: new Two.Vector(340, 330),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }, {
                nodeID: 10,
                position: new Two.Vector(340, 350),
                displacement: new Two.Vector(0, 0),
                adjacentNodes: []
            }

        ]
    }
    res.dataEx5.nodes[0].adjacentNodes.push(res.dataEx5.nodes[1]);
    res.dataEx5.nodes[0].adjacentNodes.push(res.dataEx5.nodes[2]);
    res.dataEx5.nodes[0].adjacentNodes.push(res.dataEx5.nodes[3]);
    res.dataEx5.nodes[0].adjacentNodes.push(res.dataEx5.nodes[4]);
    res.dataEx5.nodes[1].adjacentNodes.push(res.dataEx5.nodes[0]);
    res.dataEx5.nodes[1].adjacentNodes.push(res.dataEx5.nodes[4]);
    res.dataEx5.nodes[1].adjacentNodes.push(res.dataEx5.nodes[5]);
    res.dataEx5.nodes[1].adjacentNodes.push(res.dataEx5.nodes[9]);
    res.dataEx5.nodes[2].adjacentNodes.push(res.dataEx5.nodes[0]);
    res.dataEx5.nodes[2].adjacentNodes.push(res.dataEx5.nodes[3]);
    res.dataEx5.nodes[3].adjacentNodes.push(res.dataEx5.nodes[0]);
    res.dataEx5.nodes[3].adjacentNodes.push(res.dataEx5.nodes[2]);
    res.dataEx5.nodes[4].adjacentNodes.push(res.dataEx5.nodes[0]);
    res.dataEx5.nodes[4].adjacentNodes.push(res.dataEx5.nodes[5]);
    res.dataEx5.nodes[5].adjacentNodes.push(res.dataEx5.nodes[6]);
    res.dataEx5.nodes[5].adjacentNodes.push(res.dataEx5.nodes[4]);
    res.dataEx5.nodes[6].adjacentNodes.push(res.dataEx5.nodes[5]);
    res.dataEx5.nodes[6].adjacentNodes.push(res.dataEx5.nodes[7]);
    res.dataEx5.nodes[6].adjacentNodes.push(res.dataEx5.nodes[8]);
    res.dataEx5.nodes[6].adjacentNodes.push(res.dataEx5.nodes[9]);
    res.dataEx5.nodes[7].adjacentNodes.push(res.dataEx5.nodes[6]);
    res.dataEx5.nodes[8].adjacentNodes.push(res.dataEx5.nodes[6]);
    res.dataEx5.nodes[9].adjacentNodes.push(res.dataEx5.nodes[6]);
    res.dataEx5.nodes[9].adjacentNodes.push(res.dataEx5.nodes[1]);

    const dataEx6Json =
        '{"name":"all","count":18891,"children":[{"name":"M","count":10192,"children":[{"name":"M A00-A04","count":1,"children":[]},{"name":"M A15-A34","count":26,"children":[]},{"name":"M A05-A14","count":1,"children":[]},{"name":"M A35-A59","count":544,"children":[]},{"name":"M A60-A79","count":3764,"children":[]},{"name":"M A80\\u002B","count":5856,"children":[]}]},{"name":"W","count":8699,"children":[{"name":"W A00-A04","count":4,"children":[]},{"name":"W A15-A34","count":13,"children":[]},{"name":"W A35-A59","count":225,"children":[]},{"name":"W A60-A79","count":1804,"children":[]},{"name":"W A80\\u002B","count":6653,"children":[]}]}]}';
    res.dataEx6 = JSON.parse(dataEx6Json);

    // store array data as base64 blob. storing float arrays in ASCII is inefficient
    {
      const dataEx7_b64 = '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';
      const dataEx7_bin = window.atob(dataEx7_b64);
      const dataEx7_len = dataEx7_bin.length / Float32Array.BYTES_PER_ELEMENT;
      const dataview = new DataView(new ArrayBuffer(Float32Array.BYTES_PER_ELEMENT));
      const data = new Float32Array(dataEx7_len);

      for (let i = 0; i < dataEx7_len; i++) {
        const p = 4*i;
        dataview.setUint8(0, dataEx7_bin.charCodeAt(p));
        dataview.setUint8(1, dataEx7_bin.charCodeAt(p+1));
        dataview.setUint8(2, dataEx7_bin.charCodeAt(p+2));
        dataview.setUint8(3, dataEx7_bin.charCodeAt(p+3));
        data[i] = dataview.getFloat32(0, true);
      }
      const matrix = math.matrix(Array.from(data));
      res.dataEx7 = math.reshape(matrix, [dataEx7_len / 3, 3]);
    }

    res.dataEx9 = [
        [0.40574694263788946, 0.5854654636480697], [0.29589029989677595, 0.5354747588890086], [0.6844529552804697, 0.13836768948442463], [0.4982953452966432, 0.21291424741286819], [0.31765782643294793, 0.5088371622346636], [0.6077734577369743, 0.14087681991321357], [0.3350956170124326, 0.5362420291530333], [0.6331903454415919, 0.11052187879296915], [0.02421921951858759, 0.8070684051920722], [0.6682288496052516, 0.07024266489863067], [0.40140793717537016, 0.36280077215231255], [0.5374182284768889, 0.12195675743232472], [0.3713642556789353, 0.4036521561887497], [0.08979551478716713, 0.5922671122196442], [0.3170581342566826, 0.7461592969574726], [0.6077838939137791, 0.012858006941708973], [0.24084849170574213, 0.7023776162339508], [0.6296526053876531, 0.1585990916947632], [0.629850513532543, 0.154833438209085], [0.28800951557474164, 0.4677070985110682], [0.47064354540990727, 0.2058763163529242], [0.16475165271184172, 0.6527468423675578], [0.6959942655453917, 0.30351564894245153], [0.3704272858371841, 0.3711119745078266], [0.13984565189766, 0.5957949463824875], [0.10859499482949872, 0.8662906846277006], [0.4905193470257443, 0.467066577368506], [0.13822832059985043, 0.7600945220047548], [0.12373003885661607, 0.7953620673078186], [0.6282260068674712, 0.26719263029924517], [0.7613017404174452, 0.21590491987605487], [0.18849256397122716, 0.7625557154181641], [0.5299899872668677, 0.5392497894778727], [0.2451942099952654, 0.6752416064381127], [0.45020302053284234, 0.21545172965324255], [0.3970765914269916, 0.5991285730119784], [0.4870532054638922, 0.5407975581167924], [0.6201430973751285, 0.19817493687404794], [0.07586571699085934, 0.9155634544824076], [0.06340664311866213, 0.7367368771922665], [0.5964752538594521, 0.187696949460899], [0.2049253195067359, 0.7273639494826585], [0.6551199841602426, 0.1424529040903469], [0.41264230926095347, 0.49204769045784214], [0.2157842867490743, 0.7976591859227565], [0.2883254868708661, 0.37871831265463396], [0.3934780744763723, 0.4686552819961165], [0.32573045951824153, 0.6030913421436512], [0.2378583782800621, 0.7730645962291068], [0.4082617442290311, 0.49221459968805875], [0.5935357711752502, 0.20727760229461978], [0.6311628146648338, 0.15675312460339563], [0.4104272162123844, 0.42708415215027457], [0.11212827423527139, 0.6600011895385998], [0.09668141908766384, 0.8007146370892522], [0.21558675902164007, 0.7253035684915261], [0.6018400644791515, 0.17629498973174904], [0.2760932936716214, 0.6781275949310033], [0.37172210428764396, 0.5022060576008152], [0.2559862498264951, 0.6874327046058242], [0.4259038559398888, 0.526091473559167], [0.7098804268046798, 0.17728035825378888], [0.40020959085292696, 0.4516713977947218], [0.3823342057036454, 0.5070865547518382], [0.15785796447543568, 0.68153844045565], [0.5494597695925103, 0.12570568392052678], [0.5559012670269615, 0.09883044775573434], [0.1704150165743452, 0.6820798945293581], [0.386199559060849, 0.4339940683598106], [0.2934746808475112, 0.8651038821863719], [0.6347457490724938, 0.1928374055105082], [0.5963998027441334, 0.21887740873379152], [0.26950299850193227, 0.6821940164862433], [0.22863811432570894, 0.49563573745717976], [0.63757163249652, 0.20697902077242045], [0.7417915524065306, 0.2748154157644475], [0.1657287185688156, 0.7495350138655414], [0.22642918201536763, 0.8012523423101838], [0.6347222214113332, 0.2557807898821535], [0.6568206385128089, 0.2211522853591323], [0.405761857864693, 0.5303612612149048], [0.6730441284734824, 0.10937332503802766], [0.418110342472903, 0.5557696486842058], [0.29131266550168655, 0.450833167392434], [0.3206474434601173, 0.8806699275640799], [0.47416958026803746, 0.3853182816249916], [0.6802765251290102, 0.2460701434900942], [0.23617361690181848, 0.795435214765834], [0.1709856752635214, 0.7061277227964682], [0.42038395016411345, 0.44932877197758747], [0.2298966259956883, 0.7503840331523799], [0.294996909822971, 0.4895337907698808], [0.6690764292326901, 0.1975723441386606], [0.6106854972643482, 0.18955189986748253], [0.19238952630570827, 0.768255387052923], [0.6246375075976843, 0.26503348062724574], [0.4940265375199472, 0.42198824719375727], [0.33232452673604973, 0.47521560513494243], [0.20687423545587902, 0.6940068740255845], [0.42015091965814677, 0.43842258257308186], [0.6070769069245806, 0.13533834028196193], [0.6858351903559594, 0.19081489837017726], [0.3740916762183, 0.3993729510959292], [0.6332135715503197, 0.1789315269120067], [0.7576303794495298, 0.18257841228699662], [0.36776128400762154, 0.3106040970402142], [0.2914446242886707, 0.4637173885739009], [0.20409006124015713, 0.819716795099601], [0.26294990791843914, 0.799419390988876], [0.25200941880512817, 0.4148707037745657], [0.20866764374409516, 0.6950464015390833], [0.16207108978622628, 0.8414151233538696], [0.3411144143547049, 0.5112771510663505], [0.43624622075937425, 0.34041500573730377], [0.5863558757867747, 0.15100408973993462], [0.5463031170665957, 0.18497714629229745], [0.15235810437107195, 0.7138719276120921], [0.10663960505223086, 0.6239139730287473], [0.3030791422666367, 0.6506838105031736], [0.5713686233764365, 0.23573280949146658], [0.43311723420692505, 0.5040052151095498], [0.6425027663801657, 0.07614302911607074], [0.2833358542681681, 0.686302213749483], [0.7058130050158596, 0.07018890360725977], [0.09013474772455252, 0.6397661103742452], [0.22163071575439844, 0.7310917207537722], [0.7703815043386633, 0.11471035152724586], [0.37366145351760865, 0.5226150990663685], [0.24705970849489836, 0.8575854521655335], [0.32383505603102436, 0.5771827550676217], [0.3967645375084715, 0.4853662870291807], [0.29005438535844563, 0.7252066566039178], [0.18878553972307774, 0.7441430752705571], [0.6765109099400579, 0.24140835991211654], [0.6245093018296972, 0.0991035726441794], [0.4509816492827431, 0.4416131940593886], [0.27063384034165616, 0.4261696531806829], [0.2772403229085408, 0.43698810453983117], [0.29397135120797435, 0.5090317971581627], [0.5753723994418267, 0.10088920181122503], [0.6381249129709428, 0.2200712099314152], [0.5245803370331612, 0.4270947213963026], [0.3717217508614861, 0.5218768279309071], [0.6887347553894387, 0.1870376287863775], [0.2316480400391973, 0.7990891825599156], [0.623516815779117, 0.19311988341846076], [0.4068309546042851, 0.5087256380535139], [0.25023104158108384, 0.678024203248672], [0.1614397041609971, 0.7642879059242496], [0.1594419339483275, 0.7192641433133806]
    ];

    return res;
}

// functions for exercise 1 (stacked bar chart)
function getBlueRedColorScale(numColors) {
    switch (numColors) {
        case 2:
            return ['#00429d', '#93003a'];
        case 3:
            return ['#00429d', '#b5b5b5', '#93003a'];
        case 4:
            return ['#00429d', '#527eb7', '#d64b66', '#93003a'];
        case 5:
            return ['#00429d', '#527eb7', '#b5b5b5', '#d64b66', '#93003a'];
        case 6:
            return ['#00429d', '#3f69af', '#6393bf', '#db6d7c', '#c72c54', '#93003a'];
        case 7:
            return ['#00429d', '#3f69af', '#6393bf', '#b5b5b5', '#db6d7c', '#c72c54', '#93003a'];
        case 8:
            return ['#00429d', '#355faa', '#527eb7', '#6c9dc2', '#d97e88', '#d64b66', '#bc1d4d', '#93003a'];
        case 9:
            return ['#00429d', '#355faa', '#527eb7', '#6c9dc2', '#b5b5b5', '#d97e88', '#d64b66', '#bc1d4d', '#93003a'];
        case 10:
            return ['#00429d', '#2e59a8', '#4772b2', '#5c8abc', '#72a4c4', '#d68990', '#da5f73', '#ce385b', '#b51548', '#93003a'];
        default:
            throw new Error("invalid value for parameter numColors");
    }
}

// functions for exercise 2 (KDE)
function _x_scale_for_ex2(num) {
    return 50 + num / 100 * 800;
}

function _y_scale_for_ex2(num) {
    return 600 - 50 - num / 0.05 * 500;
}

function drawAxesForExercise2(two) {
    // x
    two.makeLine(_x_scale_for_ex2(0), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(100), _y_scale_for_ex2(-0.001));
    two.makeLine(_x_scale_for_ex2(0), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(0), _y_scale_for_ex2(-0.002));
    two.makeLine(_x_scale_for_ex2(100), _y_scale_for_ex2(-0.001), _x_scale_for_ex2(100), _y_scale_for_ex2(-0.002));
    two.makeText('0', _x_scale_for_ex2(0), _y_scale_for_ex2(-0.004));
    two.makeText('100', _x_scale_for_ex2(100), _y_scale_for_ex2(-0.004));

    // y
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0), _x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0.05));
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0), _x_scale_for_ex2(0) - 6, _y_scale_for_ex2(0));
    two.makeLine(_x_scale_for_ex2(0) - 3, _y_scale_for_ex2(0.05), _x_scale_for_ex2(0) - 6, _y_scale_for_ex2(0.05));
    two.makeText('0', _x_scale_for_ex2(0) - 15, _y_scale_for_ex2(0));
    const t = two.makeText('0.05', _x_scale_for_ex2(0) - 25, _y_scale_for_ex2(0.05));
}

function createPathFromXY(X, Y) {
    const anchors = [];
    X.forEach((x_, i) => {
        anchors.push(new Two.Anchor(_x_scale_for_ex2(x_), _y_scale_for_ex2(Y[i])));
    });

    const path = new Two.Path(anchors, false, false);
    path.stroke = 'blue';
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
function makeGraph(two, graph,) {

    const DIAMETER = 10;
    // add all links
    graph.nodes.forEach((node) => {
        // add all links to adjacent nodes
        node.adjacentNodes.forEach((adjacentNode) => {
            const line = two.makeLine(node.position.x, node.position.y,
                adjacentNode.position.x, adjacentNode.position.y);
            line.stroke = "gray";
            line.linewidth = 2;

        });

    });
    // add all nodes
    graph.nodes.forEach((node) => {
        const nodeCircle = two.makeCircle(node.position.x, node.position.y, DIAMETER);
        nodeCircle.fill = '#516482';
        nodeCircle.linewidth = 2;
        two.makeText(node.nodeID, node.position.x, node.position.y, { size: 10, alignment: "center", stroke: "white" });
    });
}

// amount of iterations for exercise 5
const totalIterations = 350;

//drawing area for exercise 5
const drawingArea = {
    width: 900,
    height: 600
};

// optimal pairwise distance
const l = Math.sqrt((drawingArea.width * drawingArea.height) / getData().dataEx5.nodes.length);

/**
 * The attractive force function used in the Fruchterman-Reingold algorithm.
 * @param {number} d 
 */
function fa(d) {
    if (Number.isNaN(d)) {
        return 0;
    }
    return Math.abs((d ** 2) / l);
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
 * Suspends the current thread for the specified amount of time.
 * @param {number} milliseconds 
 */
function sleep(milliseconds) {
    const date = Date.now();
    let currentDate = null;
    do {
        currentDate = Date.now();
    } while (currentDate - date < milliseconds);
}

/**
 * For a matrix (math.js framework matrix), return its 3 eigenvectors. The
 * eigenvectors are sorted in descending order of their norm; i.e., the longest
 * vector is in the first position of the array.
 *
 * @param {matrix} Matrix
 */
function getEigenvectors(matrix) {
  const eigenvectors = math.eigs(matrix);
  const len = math.size(eigenvectors.values)._data[0];
  const vals = [...Array(len).keys()].map(d => eigenvectors.values._data[d]);
  const _vals = [...Array(len).keys()].map(d => eigenvectors.values._data[d]);
  _vals.sort((a,b) => b - a);

  const _vecs = [...Array(len).keys()].map(d => math.column(eigenvectors.vectors, d));
  const vecs = _vals.map(d => {
    const d_idx = vals.indexOf(d);
    return _vecs[d_idx];
  });

  return vecs;
}

function drawUnitSquareScatterPlotAxes(two) {
    two.makeLine(250, 500, 650, 500); //x axis
    two.makeLine(250, 500, 250, 100); //y axis
    two.makeText("0", 250, 510);
    two.makeText("1", 240, 103);
    two.makeText("1", 648, 510);
}

function drawToUnitSquareScatterPlot(two, data, color) {
    data.forEach(vec => {
        const nodeCircle = two.makeCircle(250 + vec[0] * 400, 500 - vec[1] * 400, 3);
        nodeCircle.fill = color;
        nodeCircle.linewidth = 0;
    });
}

function getTenDistinctColors() {
    return [
        '#33a02c', '#1f78b4', '#e31a1c', '#ff7f00', '#cab2d6', '#6a3d9a', '#a6cee3', '#b2df8a', '#fb9a99', '#fdbf6f'
    ];
}

//make sure that everything is loaded and all functions are ready to call before running framework
window.onload = start;
