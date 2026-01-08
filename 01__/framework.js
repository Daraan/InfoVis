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
    drawingArea.style.height = "1100px";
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
        height: 1200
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
    res.a01Task4a = {
        "results": [
            {
                "party": "CDU",
                "result2021": 18.9,
                "result2017": 26.8
            },
            {
                "party": "SPD",
                "result2021": 25.7,
                "result2017": 20.5
            },
            {
                "party": "AFD",
                "result2021": 10.3,
                "result2017": 12.6
            },
            {
                "party": "FDP",
                "result2021": 11.5,
                "result2017": 10.8
            },
            {
                "party": "DIE LINKE",
                "result2021": 4.9,
                "result2017": 9.2
            },
            {
                "party": "GRÜNE",
                "result2021": 14.8,
                "result2017": 9
            },
            {
                "party": "CSU",
                "result2021": 5.2,
                "result2017": 6.2
            },
            {
                "party": "SSW",
                "result2021": 0.1,
                "result2017": 0
            },
            {
                "party": "OTHER",
                "result2021": 8.5
            }
        ],
        "source": "https://www.bundeswahlleiter.de/"
    }
    res.a01Task4b = {
        "stateResults": [{
            "state": "Baden-Württemberg",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 24.8
                },
                {
                    "party": "SPD",
                    "result2021": 21.6
                },
                {
                    "party": "AFD",
                    "result2021": 9.6
                },
                {
                    "party": "FDP",
                    "result2021": 15.3
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 3.3
                },
                {
                    "party": "GRÜNE",
                    "result2021": 17.2
                },
                {
                    "party": "OTHER",
                    "result2021": 8.2
                }
            ]
        }, {
            "state": "Bayern",
            "results": [
                {
                    "party": "CSU",
                    "result2021": 31.7
                },
                {
                    "party": "SPD",
                    "result2021": 18.0
                },
                {
                    "party": "AFD",
                    "result2021": 9.0
                },
                {
                    "party": "FDP",
                    "result2021": 10.5
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 2.8
                },
                {
                    "party": "GRÜNE",
                    "result2021": 14.1
                },
                {
                    "party": "OTHER",
                    "result2021": 13.9
                }
            ]
        }, {
            "state": "Berlin",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 15.9
                },
                {
                    "party": "SPD",
                    "result2021": 23.5
                },
                {
                    "party": "AFD",
                    "result2021": 8.4
                },
                {
                    "party": "FDP",
                    "result2021": 9.1
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 11.4
                },
                {
                    "party": "GRÜNE",
                    "result2021": 22.4
                },
                {
                    "party": "OTHER",
                    "result2021": 9.4
                }
            ]
        }, {
            "state": "Brandenburg",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 15.3
                },
                {
                    "party": "SPD",
                    "result2021": 29.5
                },
                {
                    "party": "AFD",
                    "result2021": 18.1
                },
                {
                    "party": "FDP",
                    "result2021": 9.3
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 8.5
                },
                {
                    "party": "GRÜNE",
                    "result2021": 9.0
                },
                {
                    "party": "OTHER",
                    "result2021": 10.3
                }
            ]
        }, {
            "state": "Bremen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 17.2
                },
                {
                    "party": "SPD",
                    "result2021": 31.5
                },
                {
                    "party": "AFD",
                    "result2021": 6.9
                },
                {
                    "party": "FDP",
                    "result2021": 9.3
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 7.7
                },
                {
                    "party": "GRÜNE",
                    "result2021": 20.8
                },
                {
                    "party": "OTHER",
                    "result2021": 6.5
                }
            ]
        }, {
            "state": "Hamburg",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 15.5
                },
                {
                    "party": "SPD",
                    "result2021": 29.7
                },
                {
                    "party": "AFD",
                    "result2021": 5.0
                },
                {
                    "party": "FDP",
                    "result2021": 11.4
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 6.7
                },
                {
                    "party": "GRÜNE",
                    "result2021": 24.9
                },
                {
                    "party": "OTHER",
                    "result2021": 6.8
                }
            ]
        }, {
            "state": "Hessen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 22.8
                },
                {
                    "party": "SPD",
                    "result2021": 27.6
                },
                {
                    "party": "AFD",
                    "result2021": 8.8
                },
                {
                    "party": "FDP",
                    "result2021": 12.8
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 4.3
                },
                {
                    "party": "GRÜNE",
                    "result2021": 15.8
                },
                {
                    "party": "OTHER",
                    "result2021": 7.9
                }
            ]
        }, {
            "state": "Mecklenburg-Vorpommern",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 17.4
                },
                {
                    "party": "SPD",
                    "result2021": 29.1
                },
                {
                    "party": "AFD",
                    "result2021": 18.0
                },
                {
                    "party": "FDP",
                    "result2021": 8.2
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 11.1
                },
                {
                    "party": "GRÜNE",
                    "result2021": 7.8
                },
                {
                    "party": "OTHER",
                    "result2021": 8.4
                }
            ]
        }, {
            "state": "Niedersachsen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 24.2
                },
                {
                    "party": "SPD",
                    "result2021": 33.1
                },
                {
                    "party": "AFD",
                    "result2021": 7.4
                },
                {
                    "party": "FDP",
                    "result2021": 10.5
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 3.3
                },
                {
                    "party": "GRÜNE",
                    "result2021": 16.1
                },
                {
                    "party": "OTHER",
                    "result2021": 5.4
                }
            ]
        }, {
            "state": "Nordrhein-Westfalen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 26.0
                },
                {
                    "party": "SPD",
                    "result2021": 29.1
                },
                {
                    "party": "AFD",
                    "result2021": 7.3
                },
                {
                    "party": "FDP",
                    "result2021": 11.4
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 3.7
                },
                {
                    "party": "GRÜNE",
                    "result2021": 16.1
                },
                {
                    "party": "OTHER",
                    "result2021": 6.5
                }
            ]
        }, {
            "state": "Rheinland-Pfalz",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 24.7
                },
                {
                    "party": "SPD",
                    "result2021": 29.4
                },
                {
                    "party": "AFD",
                    "result2021": 9.2
                },
                {
                    "party": "FDP",
                    "result2021": 11.7
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 3.3
                },
                {
                    "party": "GRÜNE",
                    "result2021": 12.6
                },
                {
                    "party": "OTHER",
                    "result2021": 9.2
                }
            ]
        }, {
            "state": "Saarland",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 23.6
                },
                {
                    "party": "SPD",
                    "result2021": 37.3
                },
                {
                    "party": "AFD",
                    "result2021": 10.0
                },
                {
                    "party": "FDP",
                    "result2021": 11.5
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 7.2
                },
                {
                    "party": "OTHER",
                    "result2021": 10.5
                }
            ]
        }, {
            "state": "Sachsen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 17.2
                },
                {
                    "party": "SPD",
                    "result2021": 19.3
                },
                {
                    "party": "AFD",
                    "result2021": 24.6
                },
                {
                    "party": "FDP",
                    "result2021": 11.0
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 9.3
                },
                {
                    "party": "GRÜNE",
                    "result2021": 8.6
                },
                {
                    "party": "OTHER",
                    "result2021": 9.9
                }
            ]
        }, {
            "state": "Sachsen-Anhalt",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 21.0
                },
                {
                    "party": "SPD",
                    "result2021": 25.4
                },
                {
                    "party": "AFD",
                    "result2021": 19.6
                },
                {
                    "party": "FDP",
                    "result2021": 9.5
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 9.6
                },
                {
                    "party": "GRÜNE",
                    "result2021": 6.5
                },
                {
                    "party": "OTHER",
                    "result2021": 8.4
                }
            ]
        }, {
            "state": "Schleswig-Holstein",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 22.0
                },
                {
                    "party": "SPD",
                    "result2021": 28.0
                },
                {
                    "party": "AFD",
                    "result2021": 6.8
                },
                {
                    "party": "FDP",
                    "result2021": 12.5
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 3.6
                },
                {
                    "party": "GRÜNE",
                    "result2021": 18.3
                },
                {
                    "party": "SSW",
                    "result2021": 3.2
                },
                {
                    "party": "OTHER",
                    "result2021": 5.6
                }
            ]
        }, {
            "state": "Thüringen",
            "results": [
                {
                    "party": "CDU",
                    "result2021": 16.9
                },
                {
                    "party": "SPD",
                    "result2021": 23.4
                },
                {
                    "party": "AFD",
                    "result2021": 24.0
                },
                {
                    "party": "FDP",
                    "result2021": 9.0
                },
                {
                    "party": "DIE LINKE",
                    "result2021": 11.4
                },
                {
                    "party": "GRÜNE",
                    "result2021": 6.6
                },
                {
                    "party": "OTHER",
                    "result2021": 8.7
                }
            ]
        },
        ],
        "source": "https://www.bundeswahlleiter.de/"

    }
    return res;
}

// functions for exercise 1 (stacked bar chart)
// gets the party color
function getPartyColorEx01(party) {
    switch (party) {
        case 'CDU':
            return '#004b76';
        case 'SPD':
            return '#c0003d';
        case 'AFD':
            return '#80cdec';
        case 'FDP':
            return '#f7bc3d';
        case 'DIE LINKE':
            return '#5f316e';
        case 'GRÜNE':
            return '#008549';
        case 'DIE LINKE':
            return '#5f316e';
        case 'CSU':
            return '#0076b6';
        case 'SSW':
            return '#ededed';
        case 'OTHER':
            return '#bec5c9';
        default:
            throw new Error("invalid value for parameter numColors");
    }
}


function xScale(val) {
    return val / 50 * 250
}
function yScale(val) {
    return val / 50 * 400
}

//make sure that everything is loaded and all functions are ready to call before running framework
window.onload = start;
