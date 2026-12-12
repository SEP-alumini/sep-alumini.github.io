{
if( line==0 || wasblank==1) {
	wasblank=0
	line = line + 1
	print $1 " " $2 " " $3 " " $4 " ..."
	if(space > 0)  print ""
	}
if( NF == 0 ) { wasblank=1 }
else          { wasblank=0 }
}
