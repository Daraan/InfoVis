"use strict";


function getTutorialInfo() {
    return {
        exerciseNum: 0,
    };
}


function draw(two) {
    const styles = {
        size: 18,
        family: "sans-serif"
    };

    //makeRectangle(x, y, width, height)
    const rectA = two.makeRectangle(150, 100, 200, 100);
    rectA.stroke = "orange";
    two.makeText("Rectangle", 150, 100, styles);

    //makeRoundedRectangle(x, y, width, height, radius)
    const rectB = two.makeRoundedRectangle(400, 100, 200, 100, 10);
    rectB.stroke = "blue";
    rectB.linewidth = 5;
    two.makeText("Rounded Rectangle", 400, 100, styles);

    //makeCircle(x, y, radius)
    const circA = two.makeCircle(150, 250, 75);
    circA.fill = "yellow";
    circA.noStroke();
    two.makeText("Circle", 150, 250, styles);

    //makeEllipse(x, y, width, height)
    const ellipseA = two.makeEllipse(400, 250, 100, 75);
    ellipseA.fill = "pink";
    ellipseA.stroke = "red";
    ellipseA.linewidth = 4;
    two.makeText("Ellipse", 400, 250, styles);

    //makeLine(x1, y1, x2, y2)
    const line = two.makeLine(550, 50, 750, 150);
    line.stroke = "green";
    line.linewidth = 6;
    line.noFill();
    two.makeText("Line", 700, 60, styles);
    
    //Anchor(x,y)
    //makePath(vertices, isOpen)
    const path = two.makePath(
        [new Two.Anchor(550, 200),
         new Two.Anchor(650, 300),
         new Two.Anchor(750, 200)],
        true);
    path.stroke = "cyan";
    path.linewidth = 3;
    path.noFill();
    two.makeText("Path", 650, 220, styles);
    
    //makeCurve(vertices, isOpen)
    const curve = two.makeCurve(
        [new Two.Anchor(50, 400),
         new Two.Anchor(300, 450),
         new Two.Anchor(500, 400),
         new Two.Anchor(750, 550)],
        true);
    curve.stroke = "brown";
    curve.linewidth = 5;
    curve.noFill();
    two.makeText("Curve", 350, 400, styles);

}