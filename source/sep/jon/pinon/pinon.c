
#include <stdio.h>
#include <vplot.h>

MAIN_(){}	/* get around a sun linker bug */

main(argc, argv)
int argc;
char *argv[5];
{
char line[100];
int count, delta, i1,i2;
int alias1, alias2, outside1, outside2;
float x,y, d;
float   atof();
delta = atof( argv[1]);
count = 0.;
for( i1=0; i1<=5280; i1=i1+delta)  {
for( i2=0; i2<=5280; i2=i2+delta)  {
	alias1   =   (i1/(2*delta))*(2*delta) != i1;
	alias2   =   (i2/(2*delta))*(2*delta) != i2;
	outside1 =  i1> 5280/2 ;
	outside2 =  i2> 5280/2;
	if( (outside1 | outside2)  &  (alias1 | alias2) )
		count = count + 0;
	else {
		count = count + 1;
		x =     i1  * 8 / 5280.;
		y =     i2  * 8 / 5280.;
		d = delta/3 * 8 / 5380.;
		x = x + 1;
		y = 8.5 - y;

		vp_move( x-d, y  );
		vp_draw( x+d, y  );

		vp_move( x  , y-d);
		vp_draw( x  , y+d);

/*		vp_text( x, y,  5, 0, "+");*/
		}
	}}
	sprintf( line, "Proposed %i channel array for Pinon Flat", count );
vp_text( .5, 9.7, 9, 0, line);
	sprintf( line, "One square mile.  The small delta = %i ft.", delta );
vp_text( 1.5, 9.2, 7, 0, line);
exit(0);
}


