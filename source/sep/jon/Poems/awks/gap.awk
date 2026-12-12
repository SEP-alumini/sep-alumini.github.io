{        
for(i=1; i<=NF; i++) {        
	if (keep>0 && length($i) == 1) $i= "."        
	if (keep>1 && length($i) == 2 && $i!= "--" ) $i= ".."        
	if (keep>2 && length($i) == 3) $i= "..."        
	if (keep>3 && length($i) == 4) $i= "...."        
	if (keep>4 && length($i) == 5) $i= "....."        
	if (keep>5 && length($i) == 6) $i= "......"        
	if (keep>6 && length($i) == 7) $i= "......."        
	if (keep>7 && length($i) == 8) $i= "........"        
	}        
print " " $0        
}
