BEGIN{
#	print "<title>Try go see Jos\'s visitors and readers</title>"
#	print "<h1>Try go see <a href=../>Jos</a>\'s visitors and readers</h1>"
#	print "Some of these will have links coming back to the Jos site, others not."
#	print "Go ahead and try a few; see what happens!"
#	print "The majority of these visitors come to <a href=../oop/>learn Java from Jos</a>."
#
#	print "<body bgcolor=FFFFCC>"
	print "<p><table>"
	print "<tr><td>Count</td> <td align=center>Where from</td><tr>"
	}
{
if( $2 != "\"-\"")
print  "<tr><td align=center>" $1 "</td><td> <a href=" $2 ">"$2 "</a></td></tr>\n"
}
END{  print "</table>"}
