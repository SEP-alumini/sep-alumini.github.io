#!/usr/local/bin/perl
#
require "./cgi_handlers.pl";
&get_request;                      # retrieve the info from the filled out form


# do your own stuff here , may be save the values
					# the associative array contains pairs
					# of "name" and "entry", corresponding
					# to the form
$retreive = $rqpairs{"retreive"};
$username = $rqpairs{"username"};
$negative = $rqpairs{"negative"};
$paymethod = $rqpairs{"paymethod"};

                                   # This will be send back to the client
				   # you might use also the other routines
				   # in cgi_handler.pl

print "Content-type: text/plain\n";
print "\n";
				# Jon's handler code begins here.
print "Thank you for providing feedback to me.\n";
print "Unfortunately, I cannot read it unless I build a forms handler,\n";
print "which is a task I have only begun.\n";
print "I can print it to prove I got started though:\n\n";

while ( ($key,$val) = each %rqpairs) {  
	print "$key = $val \n"; 
}

print "For more reliable feedback:   mail jon@sep.stanford.edu\n";
print "Thanks for dropping by.\n";
print "               -jon claerbout\n";
#
