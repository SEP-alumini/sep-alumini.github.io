#!/usr/local/bin/perl
#<
#rename
#
#Usage:
#rename.x  <in.H >out.H 
#
#Input Parameters:
#
#
#Output Parameters:
#
#
#
#Description:
#
#
#
#>
#-------------------------------------------------
#
#Author: Robert Clapp, ESMB 463, 7230253
#
#Date Created:Thu Sep 16 13:06:30 PDT 1999
#
#Purpose: 
#
#

#Initial arguments
$selfoc="recursive.pl [suffix]
 
Convert from mac to unix all files with given suffix
 
";
if($#ARGV <0) {
  print STDERR $selfdoc;
  exit; 
}
 
open(FIND,"find . -print |") or die "Can't run find: $!  \n";

FILE:
	while( $filename = <FIND>){
# 		next FILE unless -f $filename;
		if($filename=~/$ARGV[0]$/){
	  	$command="./dos2unix $filename";
			print STDERR "found filwe $filename \n ";
 	   	system($command) == 0
 	      or print STDERR "ERROR: system $command failed: $? \n";
		}
	}




 


