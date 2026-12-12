#!/usr/local/python/bin/python

import sys, string, re, time, os

logdirs = (
	'/net/sepwww/sepwww/current/logs',
	'/net/sepwww/sepwww/apache/var/log',
	'/net/sepwww/sepwww/current/logs/oldlog')

stanford = (
	 '(36\.51\.',
	 '171\.64\.',
	 'kana',
	 '[^\.]+\.public\.rwc\.webtv\.net/',
	 '[^\.]+\.stanford\.edu)')

if len(sys.argv) < 2:
   print "Usage: %s dir > stat" % sys.argv[0]
   print "Access statistics for the first level under directory dir."
   print "The access logs are collected from" 
   print string.join(logdirs,"\n")
   sys.exit()

dir = sys.argv[1]
patt = re.compile(dir + '\/(\w+)[\/\.]')
figs = re.compile('(?:gif|Gif|GIF|jpg|JPG|jpeg|JPEG)')
excl = re.compile('\s?' + string.join(stanford,"|"))
addr = re.compile('\s?(\S+)')

print "Access statistics for %s on %s" % (dir,time.ctime())
hits = {}

islog = re.compile('access_log')
isgz  = re.compile('gz$')
for logdir in logdirs:
   logs = filter(islog.match,os.listdir(logdir))
   for log in logs:
      filename = string.join((logdir,log),"/")
      if isgz.search(log):
         # gunzip to pipe if gzipped

         file = os.popen("gunzip -c " + filename) 
      else:
         file = open (filename)
      
      print >> sys.stderr, "In %s" % filename

      oldpage = ''
      oldaddress = ''      
      l = file.readline()
      while l:
         p = patt.search(l)
	 if p and not figs.search(l) and not excl.match(l): 
	    # Matches the pattern but not a figure and not from excluded

            page = p.group(1)
            address = addr.match(l).group(1)
	    if cmp(address,oldaddress) or cmp(page,oldpage):
	       # Hits are counted only if either address or page changes

	       if hits.has_key(page):
	          hits[page] += 1
	       else:
	          hits[page] = 1
	       oldpage = page
	       oldaddress = address
	 l = file.readline()
      file.close()

hits2 = hits.items()
hits2.sort(lambda x,y: cmp(y[1],x[1])) # Sort by hits in reverse order
for hit in hits2: 
    print "%s => %d" % hit 
