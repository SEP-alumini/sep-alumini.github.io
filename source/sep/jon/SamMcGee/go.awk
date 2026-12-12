{  
string = ""
i = 0			
while(i++ < NF) {			
	string = string " " $i			
	if(i == words) string = string "                           "			
	}			
print string
}
