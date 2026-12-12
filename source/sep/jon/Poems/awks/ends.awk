{        
for(i=1+many; i<=NF-many; i++) {
	# replace i-th word by empty space of equal length.
	space = ""
	b = " "
	for(j=1; j<= length($i); j++) {
		space = space b
		}
	$i = space
	}
string = "  "
string = ""
for(i=1; i<=NF; i++) {
	string = string " " $i
	}
print string

#hole = "             "
#s = " "
#if(      many == 3   &&  NF >= 2*many  )
#		print $1 s $2 s $3 hole $(NF-2) s $(NF-1) s $(NF)
#else if( many == 2   &&  NF >= 2*many  )
#		print $1 s $2      hole           $(NF-1) s $(NF)
#else
#		print $0

}
