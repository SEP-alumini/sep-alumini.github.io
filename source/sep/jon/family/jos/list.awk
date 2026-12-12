gawk '
{
a = $1 " " $2
$1= ""
$2= ""
b = $0
printf "%-20s%-50s\n", a, b
}'
