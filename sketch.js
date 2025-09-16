let arrayOfColorChoices = ['red', 'yellow', 'pink', 'purple', 'blue', 'green', 'teal', 'orange'];

function origami() {
  // returns result of calculation
  return random(arrayOfColorChoices);
}

function setup() {
  createCanvas(400, 400);
  
  let Colourful = origami()
  
  background(Colourful)
  
  print( Colourful, origami(), origami());
  
  strokeWeight(0.5)
   circle(140, 70, 120);
  ellipse(90, 270, 90, 75)
  square(110, 150, 180)
  quad(200, 200, 270, 100, 390, 100, 399, 250 )
  quad(70, 82, 90, 70, 90, 58, 20, 70)
  triangle(100, 75, 200, 20, 86, 300)
}
