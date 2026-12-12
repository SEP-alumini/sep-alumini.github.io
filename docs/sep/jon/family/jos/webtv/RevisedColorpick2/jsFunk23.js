
// This code is Copyright 1999 Jos Claerbout as a work-for-hire for WebTV Networks.
// No section of this code may be reproduced without written permission of the author.
// Patent pending.

var background = "000000"; 
var text = "E6E6E6";
var link = "3434FF";
var vlink = "CC33FF";
var warned = 0;
var explainSnap = 0;
var dontCheck = false;

function loadBlank()
{
    top.colorframe.location = "blank.html";
}

function doIcheckConflicts()
{
    if (document.ColorForm.snap.checked==true && dontCheck == false) //User has clicked on "check Conflicts"
    {
	if (warned == 0)
	{
            alert("Selecting the 'Snap to TV-Friendly Colors' option will automatically change your color selections to display well on a television screen. You may find it preferable to only select this option when you have selected all of your colors, rather than leaving it on all the time, as the conversion can take up to several seconds.");
	    warned = 1;
	}
	checkConflicts();
    }
    else
	dontCheck = false; 
}

function resetValues()
{
	background = "000000";
	text = "E6E6E6";
	link = "3434FF";
	vlink = "CC33FF";
        makeFieldsCurrent();
        parent.frames[1].document.location='blank.html';
}

function checkColor(name)
{
    if (name == "r" || name == "g" || name == "b") // is it an RGB?
	keepInLimits(name, 255);
    else if (name == "s" || name == "v")// is it S or B?
	keepInLimits(name, 100);
    else if (name == "h") // it must be hue
	keepInLimits(name, 360);
}

function keepInLimits(name, limit)
{
    if (document.ColorForm.elements[name].value =="")
        document.ColorForm.elements[name].value = 0;
    else if (document.ColorForm.elements[name].value >= 0 && document.ColorForm.elements[name].value <= limit)
	var foo = "bar";	
    else if (document.ColorForm.elements[name].value > limit)
	document.ColorForm.elements[name].value = limit;
    else if (document.ColorForm.elements[name].value < 0)
	document.ColorForm.elements[name].value = 0;
    else 
    {
	if (name == "r" || name == "g" || name == "b")
	    alert("Please make sure R, G, and B values range from 0 - 255");
        else if (name == "s" || name == "v")
            alert("Please make sure S, and V values range from 0 - 100");
        else if (name == "h")
            alert("Please make sure the value for Hue ranges from 0 - 359");
	document.ColorForm.elements[name].value = 0;
    }
}

function checkTheirHex(theirHexValue)
{
    if (theirHexValue.length != 6)
    { 
	alert("That entry is not a valid hex triplet. Resetting to '000000'.");
	document.ColorForm.theirHex.value = "000000";
	return;
    }
    for (i=0;i<=6;i++)
    {
	charo= theirHexValue.charAt(i);
    	if (isDigit(charo) || isGoodLetter(charo))
	    return;
        else
        {
	    alert("That entry is not a valid hex triplet. Resetting to '000000'");
	    document.ColorForm.theirHex.value = "000000";
		return;
        }
    }
}

function isDigit(d)
{
    return (d >= "0" && d <= "9")
}

function isGoodLetter(l)
{
    return ((l >= "a" && l <= "f") || (l >= "A" && l <= "F"));
}

function findAndStoreColor(RGBarray) //Takes RGB array, stores color in approp. variable, returns hex.
{
    daHex = arrayToHex(RGBarray);
    if (getChoice() == "Background")
	background = daHex;
    else if (getChoice() == "Text")
	text = daHex;
    else if (getChoice() == "Link")
	link = daHex;
    else if (getChoice() == "Visited Link")
	vlink = daHex;
    return daHex;
}

function grow(hexElement,howMuch,tolerateMaxes)
{
		//Takes a hex and how much to grow it, returns a grown hex.
		var growY = 0;
		var maxedR = 0;
		var maxedG = 0;
		var maxedB = 0;
		workArray = hexToArray(hexElement)
		while(growY <= howMuch && maxedR + maxedG + maxedB < tolerateMaxes)

		{
		if ( workArray[0] <= 253)
		{
		    workArray[0] +=2;
			growY += .598;		
		}
		else
			maxedR = 1;
		if ( workArray[1] <= 253)
		{
		    workArray[1] +=2;
			growY += 1.174;
		}
		else
			maxedG = 1;
		if ( workArray[2] <= 253)
		{
		    workArray[2] +=2;
			growY += .228;
		}
		else
			maxedB = 1;
		}
		return arrayToHex(toArray(workArray[0],workArray[1],workArray[2]));
}

function shrink(hexElement,howMuch,tolerateMaxes)
{
	//Takes a hex, how much to shrink it, and our tolerance of maxing and returns a shrunk hex
	var shrinkY = 0;
	var maxed = 0;
	workArray = hexToArray(hexElement)
		while (shrinkY <= howMuch && maxed < tolerateMaxes)
		{
		if ( workArray[0] >= 2)
		{
		    workArray[0] -=2;
			shrinkY += .598;
		}
		else
			maxed += 1;
		if ( workArray[1] >= 2)
		{
		    workArray[1] -=2;
			shrinkY += 1.174;
		}
		else
			maxed += 1;
		if ( workArray[2] >= 2)
		{
		    workArray[2] -=2;
			shrinkY += .228;
		}
		else
			maxed += 1;
		}
		return arrayToHex(toArray(workArray[0],workArray[1],workArray[2]));
}

function Ydiff(hex1, hex2)
{
    //returns the Y difference between two hexes.
    return Math.abs(returnY2(hex1) - returnY2(hex2));
}

function willNotChangeTooMuch(hexElement, howMuch)
{
	if (howMuch*2 < returnY2(hexElement))
		return true;
}

function roomToGrow(hexValue)
{
 if (75 - Ydiff(background, hexValue) + returnY2(hexValue) < 253)
 	return true;
}

function roomToShrink(hexValue)
{
 if (returnY2(hexValue) - (75 - Ydiff(background, hexValue)) > 0)
 	return true;
}

function fixYtextBack()
{

    if (Ydiff(text,background) <= 74)
    {
     // Here are the rules:
     // 1) Unless it changes them too much, modify all colors equally on whatever component is active 
     // 2) Try to modify all colors equally on whatever component is not active
     // 3) Unless it changes them too much, modify hue on whatever color is active
     // 4) Modify hue on whatever color is not active.
    
    if (getChoice() == "Background") //They're on background, let's modify it first.
    {
	if (returnY2(background) >= returnY2(text))//we're on background, and it has a bigger Y.
	{
		if (Ydiff(background, text) <= 75)
			background = grow(background, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			text = shrink(text, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			background = grow(background, 75 - Ydiff(text, background),4);
		if (Ydiff(background, text) <= 75)
			text = shrink(text, 75 - Ydiff(text, background),4);
	}
	else //We're on background and it has a smaller "Y"
	{
	    if (Ydiff(background, text) <= 75 && willNotChangeTooMuch(background, 75 - Ydiff(text, background)))
			background = shrink(background, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			text = grow(text, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75 && willNotChangeTooMuch(background, 75 - Ydiff(text, background)))
	 		background = shrink(background, 75 - Ydiff(text, background),4);
		if (Ydiff(background, text) <= 75)
			text = grow(text, 75 - Ydiff(text, background),4);
	}
    }
    else // Text is the active component.
    {
	if (returnY2(text) >= returnY2(background))//we're on text, and it has a bigger Y.
	{
		if (Ydiff(background, text) <= 75)
			text = grow(text, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			background = shrink(background, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			text = grow(text, 75 - Ydiff(text, background),4);
		if (Ydiff(background, text) <= 75)
			background = shrink(background, 75 - Ydiff(text, background),4);

	}
	else //We're on text and it has a smaller "Y"
	{
		if (Ydiff(background, text) <= 75)
			text = shrink(text, 75 - Ydiff(text, background),1);
		if (Ydiff(background, text) <= 75)
			background = grow(background, 75 - Ydiff(text, background),1); 
		if (Ydiff(background, text) <= 75)
			text = shrink(text, 75 - Ydiff(text, background),4);
		if (Ydiff(background, text) <= 75)
			background = grow(background, 75 - Ydiff(text, background),4);
	}
    }
    }
}

function fixYlinks()
{
    if (Ydiff(background, link) <=74)// if the diff in Y is less than 74 
	if (returnY2(link) >= returnY2(background)) // if link has a bigger Y than background
     	{
         if (roomToGrow(link)) // Can we grow without going over 255?
            link = grow(link, 75 - Ydiff(background, link),4);
         else // We're going to have to shrink
             link = shrink(link, 75 - Ydiff(background, link),4)           
	}
	else // link has a smaller Y than background
     	{
            if (willNotChangeTooMuch(link, 75 - Ydiff(link, background))) //Can we shrink?
      			link = shrink(link, 75 - Ydiff(background, link),4);
            else // We're going to have to grow

				link = grow(link, 75 - Ydiff(background, link),4);    
	}
		
    if (Ydiff(background, vlink) <=74)// if the diff in Y is less than 74
		if (returnY2(vlink) >= returnY2(background)) // if vlink has a bigger Y than background
     	{
         if (roomToGrow(vlink)) // Can we grow without going over 255?
			vlink = grow(vlink, 75 - Ydiff(background, vlink),4);  
         else // We're going to have to shrink
           	vlink = shrink(vlink, 75 - Ydiff(background, vlink),4); 
	}
		else // Vlink has a smaller Y than background
     	{
         if (willNotChangeTooMuch(vlink, 75 - Ydiff(vlink, background))) //Can we shrink?
			vlink = shrink(vlink, 75 - Ydiff(background, vlink),4); 
         else // We're going to have to grow
			vlink = grow(vlink, 75 - Ydiff(background, vlink),4);    
	}
}

function desaturateConstantY(passedArray, limit)
//Takes a color and returns the closest desaturated equivalent with idenitical "Y"
{
    ourR = passedArray[0];  
    ourG = passedArray[1];
    ourB = passedArray[2];
    ourY = returnY(ourR, ourG, ourB);
    while (RGBtoHSB(toArray(ourR,ourG,ourB))[1] > limit) //As long as the color is saturated 
    {
	 // Rules:
	 // 1 - Add "1" to the miniumum RGB value as well as any "0" values.
	 // 2 - If this changes Y more than 1 point, add or subtract across the board to restore it.
	 // 3 - Stay in loop until proper saturation is reached.

	bubbleSort(toArray(ourR,ourG,ourB), passedArray.length);
	if (ourR == min || ourR == 0)
	    ourR +=2;
	else if (ourR == max || ourR == 255)
	    ourR -=2;
    if (ourG == min || ourG == 0)
	    ourG +=2;
    else if (ourG == max || ourG == 255)
	    ourG -=2;
    if (ourB == min || ourB == 0)
	    ourB +=2;
    else if (ourB ==  max || ourB == 255)
	    ourB -=2;
	
	if (ourY +1 < returnY(ourR, ourG, ourB)) // Y now too large?
	{
	    ourR -=1;
	    ourG -=1;
	    ourB -=1;
	}
	else if(ourY - 1 > returnY(ourR, ourG, ourB)) // Y now too small?
	{
	    ourR +=1;
	    ourG +=1;
	    ourB +=1;
	} 
    }
    return (convertToHex(Math.round(ourR)) + convertToHex(Math.round(ourG)) + convertToHex(Math.round(ourB)));
}

function checkForBrightWhites(hexValue)
{
    if (parseInt(hexValue.substring(0,2),16) > 230 && parseInt(hexValue.substring(2,4),16) > 230 && parseInt(hexValue.substring(4,6),16) > 230)
   	return "E5E5E5";
    else
    	return hexValue;
}

function deSatColor(hexValue)
{
    if ((15 > RGBtoHSB(hexToArray(hexValue))[0] || RGBtoHSB(hexToArray(hexValue))[0] > 345) && RGBtoHSB(hexToArray(hexValue))[1] > 67)
        return desaturateConstantY(hexToArray(hexValue), 65);
    else if (RGBtoHSB(hexToArray(hexValue))[1] > 82) //Note "dual gate technology"
	return desaturateConstantY(hexToArray(hexValue), 80);
    else
	return hexValue;
}

function checkConflicts()
{
    backgroundOld = background;
    textOld = text;
    linkOld = link;
    vlinkOld = vlink;
    background = checkForBrightWhites(background);
    text = checkForBrightWhites(text);
    fixYtextBack();
    fixYlinks();

   newBackAndText = deSatTwoColors(background, text);
   background = newBackAndText[0];
   text = newBackAndText[1];

   background = deSatColor(background);
   text = deSatColor(text);
   link = deSatColor(link);
   vlink = deSatColor(vlink);

   if (backgroundOld != background || textOld != text || linkOld != link || vlinkOld != vlink)
   {
	makeFieldsCurrent();
	dontCheck = true;
        parent.frames[1].document.location='blank.html';
   }
}

function deSatTwoColors(hex1, hex2)
{
    HSB1 = RGBtoHSB(hexToArray(background));
    HSB2 = RGBtoHSB(hexToArray(text));
    sat1 = parseInt(HSB1[1]);
    sat2 = parseInt(HSB2[1]);
    mod1Hue = 360 - HSB1[0];
    mod2Hue = 360 - HSB2[0];

    if (Math.abs(mod1Hue-mod2Hue) > 140 && parseInt(sat1 + sat2) > 112) 
    {
	while (parseInt(sat1 + sat2) > 110)
	{
	    sat1 -=1;
	    sat2 -=1;
	}
	var twoArray = new Array (desaturateConstantY(HSBtoRGB(HSB1), sat1), desaturateConstantY(HSBtoRGB(HSB2), sat2));
	return twoArray;
    }
    else
	return toArray(hex1, hex2);
}

function makeFieldsCurrent()
{
	if (getChoice() == "Text")
		populateFieldsFromHex(text);		
	else if (getChoice() == "Background")
		populateFieldsFromHex(background);
        else if (getChoice() == "Link")
                populateFieldsFromHex(link);
        else if (getChoice() == "Visited Link")
                populateFieldsFromHex(vlink);
}

function arrayToHex(theirArray)
{
    firstValue = convertToHex(theirArray[0]);
    secondValue = convertToHex(theirArray[1]);
    thirdValue = convertToHex(theirArray[2]);
    theirHex = firstValue + secondValue + thirdValue;
    return theirHex;
}

function hexToArray(hexValue)
{
var tempArray = new Array(parseInt(hexValue.substring(0,2),16),parseInt(hexValue.substring(2,4),16),parseInt(hexValue.substring(4,6),16))
return tempArray;
}

function populateFieldsFromHex(hexValue)
{
    document.ColorForm.r.value = parseInt(hexValue.substring(0,2),16);
    document.ColorForm.g.value = parseInt(hexValue.substring(2,4),16);
    document.ColorForm.b.value = parseInt(hexValue.substring(4,6),16);
    document.ColorForm.theirHex.value = hexValue;
    document.ColorForm.h.value = RGBtoHSB(hexToArray(hexValue))[0];
    document.ColorForm.s.value = RGBtoHSB(hexToArray(hexValue))[1];
    document.ColorForm.v.value = RGBtoHSB(hexToArray(hexValue))[2];
    setYfields(hexToArray(hexValue));
}

function populateRGB()//Make sure user-entered values are "sticky".
{
    if (getChoice() == "Background")
	populateFieldsFromHex(background);
    else if (getChoice() == "Text")
	populateFieldsFromHex(text);
    else if (getChoice() == "Link")
	    populateFieldsFromHex(link);
    else if (getChoice() == "Visited Link")
            populateFieldsFromHex(link);
}

function getChoice() //Returns the text in the pull-down menu
{
    for (var i = 0; i < document.ColorForm.optionList.length; i++) 
    {
	if (document.ColorForm.optionList.options[i].selected == true) 
	{
	    return document.ColorForm.optionList.options[i].text;
	}
    }
    return null;
}

function getNotChoice(choice) //Returns the text in the pull-down menu
{
    if (choice == "Background")
	return text;
    else
	return background;
    return null;
}

function getNotChoiceString(choice) //Returns the text in the pull-down menu
{
    if (choice == "Background")
	return "text";
    else
	return "background";
    return null;
}

function convertToHex(num) //Bill Dortch is the man.
{
var chars = "0123456789ABCDEF";
  return chars.charAt((num>>4)&0xf)+chars.charAt(num&0xf);
}

function HSBtoRGB(HSBvalues)
{
    Hue = HSBvalues[0];
    Sat = HSBvalues[1]/100;
    Bri = HSBvalues[2]/100;
    var exit = "false";
    if(Sat == 0 ) 
    {
	red =  Bri;
	green =  Bri;
	blue =  Bri;
	var exit="true";
    }
    if (exit != "true")
    {
	Hue = Hue/60;                     
	var i = Math.floor(Hue);
	var f =  Hue -  i;                     
	var p =  Bri * (1.0 -  Sat );
	var q =  Bri * (1.0 -  Sat *  f );
	var t =  Bri * (1.0 -  Sat * ( 1.0 -  f ) );
	
	if (i ==0)
	{
	    red =  Bri;
	    green =  t;
	    blue =  p;
	}
	else if ( i==1)
	{
	    red =  q;
	    green =  Bri;
	    blue =  p;
	}
	else if ( i==2)
	{
	    red =  p;
	    green =  Bri;
	    blue =  t;
	}
	else if ( i==3)
	{
	    red =  p;
	    green =  q;
	    blue =  Bri;
	}
	else if( i==4)
	{
	    red =  t;
	    green =   p;
	    blue =  Bri;
	}
	else
	{
	    red =  Bri;
	    green =  p;
	    blue =  q;
	}
    }
    var newRGB = new Array(red*255, green*255, blue*255);
    return newRGB;
}

function RGBtoHSB(colors)
//takes red green and blue decimal values and sets Hue, Saturation, ind brightness variables.
{
    var red = colors[0];
    var green = colors[1];
    var blue = colors[2]; 
    bubbleSort(colors,colors.length);
    var domainBase, domainOffset;
    if (max == 0)
    {
    		Bri = 0;
    		Sat = 0;
    }
    else
    {
    		Bri = max/255;
    		Sat = (Bri - (min / 255.0))/Bri;
    }
    var oneSixth = 1.0/ 6.0;
    domainOffset = ( mid -  min) /( max -  min) / 6.0;
    
    if (max==min)
    	Hue = 0;
    else
    {
	if (red == max)
	{ 
	    if ( mid ==  green)
		domainBase = 0 / 6.0;       
	    else
	    { 
		domainBase = 5 / 6.0;       
		domainOffset =  oneSixth -  domainOffset;
	    }
	}
	else if ( green ==  max)
	{ 
	    if ( mid ==  blue)
		domainBase = 2 / 6.0;       
	    else
	    { 
		domainBase = 1 / 6.0;      
		domainOffset =  oneSixth -  domainOffset;
	    }
	}
	else
	{ 
	    if ( mid ==  red)
		domainBase = 4 / 6.0;       
	    else
	    { 
		domainBase = 3 / 6.0;       
		domainOffset =  oneSixth -  domainOffset;
	    }
	}
	Hue =  domainBase +  domainOffset;
    }
    var HSBarray = new Array(Math.round(Hue*360), Math.round(100*Sat), Math.round(100*Bri));
    return HSBarray; 
}

function bubbleSort(arrayName,length) {
     for (var i=0; i<(length-1); i++)
         for (var j=i+1; j<length; j++)
             if (arrayName[j] < arrayName[i]) {
                 var dummy = arrayName[i];
                 arrayName[i] = arrayName[j];
                 arrayName[j] = dummy;
             }
min = arrayName[0];
max = arrayName[2];
mid = arrayName[1];
return arrayName;
}

function toArray(x,y,z)
{
    var sillyArray = new Array(x,y,z);
    return sillyArray;
}

function theirHexChange(theirHex)
{
    checkTheirHex(theirHex);
    populateFieldsFromHex(findAndStoreColor(hexToArray(document.ColorForm.theirHex.value)));
    parent.frames[1].document.location='blank.html';
}

function RGBchange(formField)
{
    checkColor(formField);
    theirRGB = toArray(document.ColorForm.r.value,document.ColorForm.g.value,document.ColorForm.b.value);
    populateFieldsFromHex(findAndStoreColor(theirRGB));
    parent.frames[1].document.location='blank.html';
}

function setYfields(RGBarray)
{
    document.ColorForm.Y.value = Math.round(RGBtoYUV(arrayToHex(RGBarray)));
}

function resetY()
{
    if (warned == 0)
    	alert("The value for Y cannot be changed manually");
    setYfields(toArray(document.ColorForm.r.value,document.ColorForm.g.value,document.ColorForm.b.value));
    warned = 1;
}

function HSBchange(formField)
{
    checkColor(formField);
    newRGB = HSBtoRGB(toArray(document.ColorForm.h.value,document.ColorForm.s.value,document.ColorForm.v.value));

    document.ColorForm.r.value = Math.round(newRGB[0]);
    document.ColorForm.g.value = Math.round(newRGB[1]);
    document.ColorForm.b.value = Math.round(newRGB[2]);
    findAndStoreColor(newRGB);
    setYfields(newRGB);
    parent.frames[1].document.location='blank.html';
}

function returnY(red, green, blue)
{
    return (.299*red+.587*green+.114*blue);
}

function returnY2(hex)
{
    return (.299*hexToArray(hex)[0]+.587*hexToArray(hex)[1]+.114*hexToArray(hex)[2]);
}

function RGBtoYUV(hexValue)
{
Y = Math.round(.299*parseInt(hexValue.substring(0,2),16)+.587*parseInt(hexValue.substring(2,4),16)+ .114*parseInt(hexValue.substring(4,6),16)); 
return Y;
}

function fixValues()
{
    document.ColorForm.hiddenText.value = text;
    document.ColorForm.hiddenBackground.value = background;
} 
