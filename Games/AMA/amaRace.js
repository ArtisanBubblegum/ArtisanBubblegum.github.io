function RaceInputHandler(input){
	if (input[0] == "A"){
		
	}
	else if (input[0] == "B"){
		
	}
	else {
		
	}
}

setInterval( () => {DrawRace()}, 100);
var raceStep = 0;
var spurringAnim = ["|#---------|", "|-#--------|", "|--#-------|", "|---#------|", "|----#-----|", "|-----#----|", "|------#---|", "|-------#--|", "|--------#-|", "|---------#|",]
var spurringAnimStep = 0;
var spurringAnimDir = "Right";

function DrawRace(){
	let RaceText == "";
	
	if (spurringAnimDir == "Right"){
		spurringAnimStep++;
		if (spurringAnimStep == 9){
			spurringAnimDir == "Left";
		}
	}
	else if (spurringAnimDir == "Left"{
		spurringAnimStep--;
		if (spurringAnimStep == 0){
			spurringAnimDir == "Right";
		}
	}
	else {
		console.log("Error in amaRace, under Draw Race, invalid direction " + spurringAnimDir)
	}
	RaceText += spurringAnim[spurringAnimStep];
	
	document.getElementById("MapCanvas").textContent = RaceText;
}

