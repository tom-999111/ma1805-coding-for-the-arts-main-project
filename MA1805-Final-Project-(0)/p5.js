let falling = false;
let clickFrame = 0;
let petalDrops = [];
let petalSpeeds = [];
let petalDelays = [];

function setup() {
  createCanvas(900, 900);
  angleMode(DEGREES);
  background(0, 128, 0);

  let totalPetals = 23;
  for (let i = 0; i < totalPetals; i++) {
    petalDrops[i] = 0;
    petalSpeeds[i] = random(6, 12);
    petalDelays[i] = i * 4;
  }
}

function draw() {
  background(0, 128, 0);

  //Speed and duration of how the petals will fall.
  if (falling) {
    for (let i = 0; i < petalDrops.length; i++) {
      if (frameCount - clickFrame >= petalDelays[i]) {
        petalDrops[i] += petalSpeeds[i];
      }
    }
  }

  //Flower stem with rounded corners.
  fill(0, 128, 0);

push();
translate(650, 0); // Shift right by the canvas width (usually 400)
rotate(90);        // Rotate 90 degrees clockwise

  rect(width / 2, height / 2, 500, 100, 200);
    rect(width / 2, height / 7, 700, 100, 200);
     rect(width / 1, height / 6, 300, 900, 200);
       rect(width / 1, height *1, 700, 100, 200);

pop();


rect(width / 2, height / 7, 600, 36, 18);

  
  // LEAVES

  push();
  translate(0, petalDrops[0]);
  ellipse(419, 800, 150, 55);
  pop();

   push();
  translate(0, petalDrops[0]);
  ellipse(553, 700, 150, 55);
  pop();


    push();
  translate(0, petalDrops[0]);
  ellipse(419, 600, 150, 55);
  pop();

 // -----------------
  
  push();
  translate(0, petalDrops[0]);
  ellipse(800, 115, 150, 55);
  pop();

    push();
  translate(0, petalDrops[0]);
  ellipse(700, 180, 150, 55);
  pop();

 // -----------------

     push();
  translate(0, petalDrops[0]);
  ellipse(200, 800, 150, 55);
  pop();
  
  push();
  translate(0, petalDrops[0]);
  ellipse(100, 700, 150, 55);
  pop();

      push();
  translate(0, petalDrops[0]);
  ellipse(200, 600, 150, 55);
  pop();

  fill(144, 238, 144)

 
     push();
  translate(0, petalDrops[0]);
  ellipse(170, 800, 90, 29);
  pop();
  
  
     push();
  translate(0, petalDrops[0]);
  ellipse(170, 600, 90, 29);
  pop();

    push();
  translate(0, petalDrops[0]);
  ellipse(130, 700, 90, 29);
  pop();
  
    //---------- second petals fill not done yet

   push();
  translate(0, petalDrops[0]);
  ellipse(830, 119, 90, 29);
  pop();

    push();
  translate(0, petalDrops[0]);
  ellipse(730, 178, 90, 29);
  pop();

  // ------------ third petals fill

    push();
  translate(0, petalDrops[0]);
  ellipse(450, 800, 90, 29);
  pop();

   push();
  translate(0, petalDrops[0]);
  ellipse(520, 700, 90, 29);
  pop();


    push();
  translate(0, petalDrops[0]);
  ellipse(450, 600, 90, 29);
  pop();

  //PETALS

  //All of the below ellipses are my petals and the fill is so they are white.
  fill(255,219,2);


 push();
  translate(0, petalDrops[0]);
  ellipse(65, 300, 80, 40);
  pop();

  push();
  translate(0, petalDrops[1]);
  ellipse(52, 330, 80, 40);
  pop();

  push();
  translate(0, petalDrops[2]);
  ellipse(52, 355, 80, 40);
  pop();

  push();
  translate(0, petalDrops[3]);
  rotate(0);
  ellipse(52, 380, 80, 40); // mY LAST ONE CURRENTLY
  pop();

  push();
  translate(0, petalDrops[4]);
  ellipse(52, 410, 80, 40);
  pop();

  push();
  translate(0, petalDrops[5]);
  rotate(0);
  ellipse(52, 440, 80, 50);
  pop();

  push();
  translate(0, petalDrops[6]);
  rotate(2);
  ellipse(85, 470, 80, 50);
  pop();

  push();
  translate(0, petalDrops[7]);
  rotate(4);
  ellipse(130, 490, 80, 50);
  pop();

  push();
  translate(0, petalDrops[8]);
  rotate(6);
  ellipse(430, 260, 80, 50);
  pop();

  push();
  translate(0, petalDrops[9]);
  rotate(8);
  ellipse(430, 270, 80, 50);
  pop();

  push();
  translate(0, petalDrops[10]);
  rotate(10);
  ellipse(430, 280, 80, 50);
  pop();

  push();
  translate(0, petalDrops[11]);
  rotate(12);
  ellipse(430, 300, 80, 50);
  pop();

  push();
  translate(0, petalDrops[12]);
  rotate(14);
  ellipse(440, 320, 80, 50);
  pop();

  push();
  translate(0, petalDrops[13]);
  rotate(14);
  ellipse(620, 170, 80, 50);
  pop();

  push();
  translate(0, petalDrops[14]);
  rotate(14);
  ellipse(650, 190, 80, 50);
  pop();

  push();
  translate(0, petalDrops[15]);
  rotate(16);
  ellipse(680, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[16]);
  rotate(18);
  ellipse(690, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[17]);
  rotate(20);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[18]);
  rotate(22);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[19]);
  rotate(24);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[20]);
  rotate(26);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[21]);
  rotate(28);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[22]);
  rotate(28);
  ellipse(700, 200, 80, 50);
  pop();



// ________________________
  
push();
  translate(0, petalDrops[0]);
  ellipse(410, 210, 80, 40);
  pop();

  push();
  translate(0, petalDrops[1]);
  ellipse(460, 220, 80, 40);
  pop();

  push();
  translate(0, petalDrops[2]);
  ellipse(420, 490, 80, 40);  // Not working
  pop();

  push();
  translate(0, petalDrops[3]);
  rotate(0);
  ellipse(390, 180, 80, 40); // Best one
  pop();

  push();
  translate(0, petalDrops[4]);
  ellipse(370, 153, 80, 40);
  pop();

  push();
  translate(0, petalDrops[5]);
  rotate(0); 
  ellipse(480, 210, 80, 50); // Only just visible
  pop();

  push();
  translate(0, petalDrops[6]);
  rotate(2);
  ellipse(460, 270, 80, 50); // Not visile
  pop();

  push();
  translate(0, petalDrops[7]);
  rotate(4);
  ellipse(440, 150, 80, 50);
  pop();

  push();
  translate(0, petalDrops[8]);
  rotate(6);
  ellipse(560, 120, 80, 50); // First one that points out of the bottom
  pop();

  push();
  translate(0, petalDrops[9]);
  rotate(8);
  ellipse(600, 70, 80, 50); // One after it
  pop();

  push();
  translate(0, petalDrops[10]);
  rotate(10);
  ellipse(600, 10, 80, 50);
  pop();

  push();
  translate(0, petalDrops[11]);
  rotate(12);
  ellipse(380, 40, 80, 50);
  pop();

  push();
  translate(0, petalDrops[12]);
  rotate(14);
  ellipse(600, 25, 80, 50);
  pop();

  push();
  translate(0, petalDrops[13]);
  rotate(14);
  ellipse(590, -70, 80, 50);
  pop();

  push();
  translate(0, petalDrops[14]);
  rotate(14);
  ellipse(540, 70, 80, 50); // Last one I've done
  pop();

  push();
  translate(0, petalDrops[15]);
  rotate(16);
  ellipse(550, -110, 80, 50);
  pop();

  push();
  translate(0, petalDrops[16]);
  rotate(18);
  ellipse(500, -160, 80, 50);
  pop();

  push();
  translate(0, petalDrops[17]);
  rotate(20);
  ellipse(380, -80, 80, 50); // One next to one above that has issues 
  pop();

  push();
  translate(0, petalDrops[18]);
  rotate(22);
  ellipse(380, -120, 80, 50);
  pop();

  push();
  translate(0, petalDrops[19]);
  rotate(24);
  ellipse(380, -180, 80, 50);
  pop();

  push();
  translate(0, petalDrops[20]);
  rotate(26);
  ellipse(380, -240, 80, 50);
  pop();

  push();
  translate(0, petalDrops[21]);
  rotate(28);
  ellipse(360, -100, 80, 50);
  pop();

  push();
  translate(0, petalDrops[22]);
  rotate(28);
  ellipse(660, 220, 80, 50);
  pop();





// ________________________________________________________________________________

  
  push();
  translate(0, petalDrops[0]);
  ellipse(530, 290, 80, 40);
  pop();

  push();
  translate(0, petalDrops[1]);
  ellipse(452, 496, 80, 40);
  pop();

  push();
  translate(0, petalDrops[2]);
  ellipse(420, 490, 80, 40);
  pop();

  push();
  translate(0, petalDrops[3]);
  rotate(0);
  ellipse(390, 480, 80, 40);
  pop();

  push();
  translate(0, petalDrops[4]);
  ellipse(370, 453, 80, 40);
  pop();

  push();
  translate(0, petalDrops[5]);
  rotate(0);
  ellipse(480, 290, 80, 50);
  pop();

  push();
  translate(0, petalDrops[6]);
  rotate(2);
  ellipse(460, 270, 80, 50);
  pop();

  push();
  translate(0, petalDrops[7]);
  rotate(4);
  ellipse(440, 250, 80, 50);
  pop();

  push();
  translate(0, petalDrops[8]);
  rotate(6);
  ellipse(430, 260, 80, 50);
  pop();

  push();
  translate(0, petalDrops[9]);
  rotate(8);
  ellipse(430, 270, 80, 50);
  pop();

  push();
  translate(0, petalDrops[10]);
  rotate(10);
  ellipse(430, 280, 80, 50);
  pop();

  push();
  translate(0, petalDrops[11]);
  rotate(12);
  ellipse(430, 300, 80, 50);
  pop();

  push();
  translate(0, petalDrops[12]);
  rotate(14);
  ellipse(440, 320, 80, 50);
  pop();

  push();
  translate(0, petalDrops[13]);
  rotate(14);
  ellipse(620, 170, 80, 50);
  pop();

  push();
  translate(0, petalDrops[14]);
  rotate(14);
  ellipse(650, 190, 80, 50);
  pop();

  push();
  translate(0, petalDrops[15]);
  rotate(16);
  ellipse(680, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[16]);
  rotate(18);
  ellipse(690, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[17]);
  rotate(20);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[18]);
  rotate(22);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[19]);
  rotate(24);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[20]);
  rotate(26);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[21]);
  rotate(28);
  ellipse(700, 200, 80, 50);
  pop();

  push();
  translate(0, petalDrops[22]);
  rotate(28);
  ellipse(700, 200, 80, 50);
  pop();

  // ===============


  push();
  translate(0, petalDrops[1]);
  ellipse(452, 796, 80, 40);
  pop();


  push();
  translate(0, petalDrops[3]);
  rotate(0);
  ellipse(290, 680, 80, 40);
  pop();



  push();
  translate(0, petalDrops[5]);
  rotate(0);
  ellipse(180, 590, 80, 50);
  pop();


  push();
  translate(0, petalDrops[7]);
  rotate(4);
  ellipse(240, 550, 80, 50);
  pop();



  push();
  translate(0, petalDrops[9]);
  rotate(8);
  ellipse(330, 570, 80, 50);
  pop();



  push();
  translate(0, petalDrops[11]);
  rotate(12);
  ellipse(230, 600, 80, 50);
  pop();



  push();
  translate(0, petalDrops[13]);
  rotate(14);
  ellipse(920, 470, 80, 50);
  pop();



  push();
  translate(0, petalDrops[15]);
  rotate(16);
  ellipse(980, 500, 80, 50);
  pop();

  

  push();
  translate(0, petalDrops[17]);
  rotate(20);
  ellipse(800, 300, 80, 50);
  pop();



  push();
  translate(0, petalDrops[19]);
  rotate(24);
  ellipse(800, 300, 80, 50);
  pop();



  push();
  translate(0, petalDrops[21]);
  rotate(28);
  ellipse(800, 300, 80, 50);
  pop();



  //This circle is the center yellow of the flower, which is why the fill is seperate.
  fill(255,202,101); 
  circle(468, 389, 199);
   
  circle(468, 100, 199);

  circle(150, 389, 199);
      240,222,158
  fill(88, 61, 67 )
 circle(468, 389, 150);
    circle(468, 100, 150);
  circle(150,389,150)

  describe('A flower with petals that fall downward when the canvas is clicked.');
}

//Mouse click event leading to petal(s) falling.
function mouseClicked() {
  falling = true;
  clickFrame = frameCount;
}

class Petal {
  constructor(x, y, w, h, rot) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.rot = rot;
    this.vy = 0; // vertical velocity, starts at 0
    this.gravity = 0.5; // acceleration due to gravity each frame
    this.falling = false; // whether this petal has been clicked yet
    this.settled = false; // whether this petal has landed on the bottom
  }

  checkClick(mx, my) {
    // Check whether the click coordinates land inside this petal's bounding box
    if (
      mx > this.x - this.w / 2 &&
      mx < this.x + this.w / 2 &&
      my > this.y - this.h / 2 &&
      my < this.y + this.h / 2
    ) {
      this.falling = true; // start falling on click
    }
  }

  update() {
    // Petals fall only when promted and clicked by user.
    if (this.falling && !this.settled) {
      this.vy += this.gravity;
      this.y += this.vy;

      // Petals naturally stop at the bottom of the animation for realism.
      if (this.y >= height - this.h / 2) {
        this.y = height - this.h / 2;
        this.vy = 0;
        this.settled = true;
      }
    }
  }

  display() {
    push();
    fill(255, 255, 255);
    rotate(this.rot);
    ellipse(this.x, this.y, this.w, this.h);
    pop();
  }
}