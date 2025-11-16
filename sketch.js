function setup() {
  let canvas = createCanvas(350, 300);
 canvas.parent("sketch-holder");

}

function draw() {
  background(220);

  //Brownie Base 
  fill(110, 60, 20);        
  stroke(80, 40, 10);
  strokeWeight(3);
  rect(80, 100, 240, 180, 10);
 


  // CHOCOLATE CHIPS 
  fill(70, 35, 10);
  noStroke();

  // chip 1
  ellipse(140, 140, 25, 20);  
  // x=140, y=140

  // chip 2
  ellipse(230, 150, 20, 22);  
  // x=230, y=150

  // chip 3
  ellipse(190, 190, 28, 25);  
  // x=190, y=190

  // chip 4
  ellipse(120, 220, 18, 18);  
  // x=120, y=220

  // chip 5
  ellipse(260, 210, 22, 20);  
  // x=260, y=210

  // chip 6 (optional)
  ellipse(200, 250, 20, 18);  
  // x=200, y=250
}
