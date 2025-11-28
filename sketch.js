let stars = [];

function setup() {
    createCanvas(800, 800);
    background(0);
    noStroke();

    const count = 140;
    for (let i = 0; i < count; i++) {
        const x = random(width);
        const y = random(height);
        const isFivePoint = random() < 0.5;

        const baseOuter = random(2, 8);
        const innerRatio = isFivePoint ? 0.45 : 0.35;

        stars.push({
            x,
            y,
            points: isFivePoint ? 5 : 4,
            baseOuter,
            innerRatio,
            speed: random(0.015, 0.05),
            phase: random(TWO_PI),
            alphaMin: 140,
            alphaMax: 255
        });
    }
}

function draw() {
    background(0);
    noStroke();

    for (const s of stars) {
        const pulse = 0.5 + 0.5 * sin(s.phase + frameCount * s.speed);
        const outer = s.baseOuter * (0.85 + 0.35 * pulse);
        const inner = outer * s.innerRatio;
        const alpha = lerp(s.alphaMin, s.alphaMax, pulse);

        fill(255, alpha);
        drawStar(s.x, s.y, outer, inner, s.points);
    }

    drawHill();
    drawHouse();
}

// draw stars with 4 or 5 points
function drawStar(cx, cy, rOuter, rInner, npoints) {
    const angle = TWO_PI / npoints;
    const halfAngle = angle / 2;

    beginShape();
    for (let a = 0; a < TWO_PI; a += angle) {
        const x1 = cx + cos(a) * rOuter;
        const y1 = cy + sin(a) * rOuter;
        vertex(x1, y1);

        const x2 = cx + cos(a + halfAngle) * rInner;
        const y2 = cy + sin(a + halfAngle) * rInner;
        vertex(x2, y2);
    }
    endShape(CLOSE);
}

function drawHill() {
    fill(255);
    noStroke();
    beginShape();
    vertex(0, height);
    vertex(0, height * 0.50);
    bezierVertex(width * 0.15, height * 0.30, width * 0.30, height * 0.85, width * 0.50, height * 0.78);
    bezierVertex(width * 0.70, height * 0.68, width * 0.85, height * 0.80, width, height * 0.72);
    vertex(width, height);
    endShape(CLOSE);
}

// find highest point on left hill, draw house
function drawHouse() {
    const p0 = { x: 0, y: height * 0.50 };
    const p1 = { x: width * 0.15, y: height * 0.30 };
    const p2 = { x: width * 0.30, y: height * 0.85 };
    const p3 = { x: width * 0.50, y: height * 0.78 };

    let bestX = 0;
    let bestY = Infinity;
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = bezierPoint(p0.x, p1.x, p2.x, p3.x, t);
        const y = bezierPoint(p0.y, p1.y, p2.y, p3.y, t);
        if (y < bestY) { 
            bestY = y;
            bestX = x;
        }
    }
    drawHouseAt(bestX, bestY);
}

// tiny house :3
function drawHouseAt(x, y) {
    push();
    translate(x + 12, y + 10);
    rotate(0.12);
    fill(255);
    noStroke();

    const s = min(width, height) * 0.06;
    const bodyW = s * 0.9;
    const bodyH = s * 0.65;
    const roofH = s * 0.45;
    const over = s * 0.20;

    rectMode(CORNER);
    rect(-bodyW / 2, -bodyH, bodyW, bodyH);

    triangle(
        -bodyW / 2 - over, -bodyH,
         0,                -bodyH - roofH,
         bodyW / 2 + over, -bodyH
    );

    pop();
}
