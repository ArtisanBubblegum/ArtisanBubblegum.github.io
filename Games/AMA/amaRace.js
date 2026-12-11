function RaceInputHandler(input){
	if (input[1] == "A"){
		if (spurringAnimStep <= 1) {
			raceScore++;
			if (spurringAnimStep == 0){
				raceScore++;
			}
		}
		else {
			raceScore--;
		}
	}
	else if (input[1] == "B"){
		if (spurringAnimStep >= 8) {
			raceScore++;
			if (spurringAnimStep == 9){
				raceScore++;
			}
		}
		else {
			raceScore--;
		}
	}
	else if (input[0] == 1){
		if (RaceTrack001.PlayerIndex % 3 != 0){
			RaceTrack001.PlayerIndex++;
		}
	}
	else if (input[0] == -1){
		if (RaceTrack001.PlayerIndex % 3 != 1){
			RaceTrack001.PlayerIndex--;
		}
	}
}

function startRace(Track){
	raceInterval = setInterval( () => {drawRace(Track)}, 100);
	Track.PlayerIndex = Track.StartIndex;
}
function stopRace(){
	clearInterval(raceInterval);
	raceStep = 0;
	raceScore = 0;
	changeState("map");
	dialogObj.write("Congratulations!");
	dialogObj.write("Race Finished!");
}

var RaceTrack001={
	Name : "25 Meter Dash",
	PlayerPos : [2,25], //Upper Left Most is 1,1.
	PlayerIndex : 74,
	StartIndex : 74,
	Map : [[3,25],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
		[0,0],	[0,0],	[0,0],
	]
}

var raceStep = 0;
var spurringAnim = ["|#--------B|", "|A#-------B|", "|A-#------B|", "|A--#-----B|", "|A---#----B|", "|A----#---B|", "|A-----#--B|", "|A------#-B|", "|A-------#B|", "|A--------#|",]
var spurringAnimStep = 0;
var spurringAnimDir = "Right";
var raceScore = 0;

function drawRace(Track){
	RaceText = "";
	
	if (raceStep % 10 == 0 && Track.PlayerIndex > Track.Map[0][0]){
		Track.PlayerIndex -= Track.Map[0][0];
	}
	while (raceScore >= 2 && Track.PlayerIndex > Track.Map[0][0]){
		Track.PlayerIndex -= Track.Map[0][0];
		raceScore -= 2;
	}
	
	startDrawing = Track.PlayerIndex - (Track.PlayerIndex % Track.Map[0][0])
	if (Track.PlayerIndex % Track.Map[0][0] == 0){
		startDrawing -= Track.Map[0][0];
	}
	stopDrawing = startDrawing + (Track.Map[0][0] * 2);
	stopDrawing ++;
	startDrawing -= 5*Track.Map[0][0];
	startDrawing ++;
	
	if (startDrawing < 1) {
		startDrawing = 1;
	}
	if (stopDrawing > Track.Map.length){
		stopDrawing = track.Map.length;
	}
	
	
	for (i=startDrawing ; i < stopDrawing ; i++){
		if ( i % 3 == 1){
			if (i % 6 == 4){
				if (i % 9 == 7){
					RaceText += "S";
				}
				else {
					RaceText += "L";
				}
			}
			else {
				RaceText += "";
			}
		}
		if (i == Track.PlayerIndex){
			RaceText += "P";
		}
		else {
			RaceText += "#"; //i +",";
		}
		if ( i % 3 == 0 ){
			if (i % 6 == 0){
				if (i % 9 == 0){
					RaceText += "W\r\n";
				}
				else {
					RaceText += "R\r\n";
				}
			}
			else {
				RaceText += "\r\n";
			}
		}
	}
	
	//RaceText += raceScore;
	
	if (spurringAnimDir == "Right"){
		spurringAnimStep++;
		if (spurringAnimStep == 9){
			spurringAnimDir = "Left";
		}
	}
	else if (spurringAnimDir == "Left"){
		spurringAnimStep--;
		if (spurringAnimStep == 0){
			spurringAnimDir = "Right";
		}
	}
	else {
		console.log("Error in amaRace, under Draw Race, invalid direction " + spurringAnimDir)
	}
	RaceText += spurringAnim[spurringAnimStep];
	//RaceText += raceStep;
	
	document.getElementById("MapCanvas").textContent = RaceText;
	if (Track.PlayerIndex <= Track.Map[0][0]) {
		stopRace();
	}
	else {
		raceStep++;
	}	
}

