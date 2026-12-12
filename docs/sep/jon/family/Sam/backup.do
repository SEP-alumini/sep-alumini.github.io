echo ""    # Make all the pages of html (uses go, go2, and gap).

echo '<body text="#cccc77" bgcolor="#333300"   xLINK="#dddd77" LINK="#ffffbb" VLINK="#aaaa66" ><font size=2 Xface="Comic Sans">' > junk1
echo '<body text="#cccc77" bgcolor="#333300"   xLINK="#dddd77" LINK="#ffffbb" VLINK="#aaaa66" ><font size=2 face="Comic Sans">
<blockquote><blockquote>
' > junk2;
echo '
   <a href=index.html> HOME:</a> &nbsp;
   <a href=page0.html>Whole poem</a>, &nbsp;
   <a href=page1.html>Cues 4</a>,
   <a href=page2.html>3 </a>,
   <a href=page3.html>2 </a>,
   <a href=page4.html>1 </a>, &nbsp;
   <a href=gap3.html>Gaps 3 </a>,
   <a href=gap4.html>4 </a>,
   <a href=gap5.html>5 </a>,
   <a href=gap6.html>6 </a>, &nbsp;
   <a href=openers.html>Openers </a>.
   <!--
   <a href=all.html  >All</a>.
   -->
      <pre>' >junk3
echo "<pre>" > junk4

cat junk1 junk3 > page0.html;   go 99  >> page0.html
cat junk1 junk3 > page1.html;   go 4   >> page1.html
cat junk1 junk3 > page2.html;   go 3   >> page2.html
cat junk1 junk3 > page3.html;   go 2   >> page3.html
cat junk1 junk3 > page4.html;   go 1   >> page4.html

cat junk1 junk3 > gap3.html;   gap 3 >> gap3.html
cat junk1 junk3 > gap4.html;   gap 4 >> gap4.html
cat junk1 junk3 > gap5.html;   gap 5 >> gap5.html
cat junk1 junk3 > gap6.html;   gap 6 >> gap6.html

#					This batch is for printing without top links.
#cat junk1 junk4 > rage0.html;   go 99  >> rage0.html
#cat junk1 junk4 > rage1.html;   go 4   >> rage1.html
#cat junk1 junk4 > rage2.html;   go 3   >> rage2.html
#cat junk1 junk4 > rage3.html;   go 2   >> rage3.html
#cat junk1 junk4 > rage4.html;   go 1   >> rage4.html
#cat junk1 junk4 > rap3.html;   gap 3 >> rap3.html
#cat junk1 junk4 > rap4.html;   gap 4 >> rap4.html
#cat junk1 junk4 > rap5.html;   gap 5 >> rap5.html
#cat junk1 junk4 > rap6.html;   gap 6 >> rap6.html

cat junk2 junk3 > openers.html; go2    >> openers.html

cat junk1 junk3 > all.html
./go 99 >> all.html;   echo "-------------------------------------------------------">> all.html
./go 4  >> all.html;   echo "-------------------------------------------------------">> all.html
./go 3  >> all.html;   echo "-------------------------------------------------------">> all.html
./go 2  >> all.html;   echo "-------------------------------------------------------">> all.html
./go 1  >> all.html;   echo "-------------------------------------------------------">> all.html
./go2   >> all.html;   echo "-------------------------------------------------------">> all.html

/bin/rm -f rap?.html rage?.html junk?
