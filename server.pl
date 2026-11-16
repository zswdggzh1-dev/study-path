# Local static server, no dependencies. Run: perl server.pl [port]
use strict;
use warnings;
use IO::Socket::INET;
use FindBin;
use Cwd qw(abs_path);
my $root=abs_path($FindBin::Bin);
my $port=$ARGV[0]||5173;
my $server=IO::Socket::INET->new(LocalAddr=>'127.0.0.1',LocalPort=>$port,Listen=>10,ReuseAddr=>1) or die "Cannot start local server: $!\nOpen http://127.0.0.1:$port if already running.\n";
$|=1;$SIG{PIPE}='IGNORE';$SIG{CHLD}='IGNORE';
print "Open http://127.0.0.1:$port\nKeep this window open. Ctrl+C to stop.\n";
while(my $client=$server->accept()){
 my $worker=fork();
 if(!defined $worker){close $client;next;}
 if($worker){close $client;next;}
 close $server;
 $SIG{ALRM}=sub{exit 0};alarm 10;
 my $request=<$client>//'';
 while(my $line=<$client>){last if $line=~/^\r?\n$/;}
 my($method,$url)=$request=~/^(GET|HEAD)\s+(\S+)/;
 $url||='/';$url=~s/\?.*//;$url=~s/%([0-9a-fA-F]{2})/chr(hex($1))/eg;
 $url='/index.html' if $url eq '/';
 my $target=index($url,"\0")<0?abs_path("$root$url"):undef;
 my($code,$type,$body)=('404 Not Found','text/plain; charset=utf-8','Not found');
 if(defined $target&&index($target,"$root/")==0&&-f $target&&open(my $file,'<:raw',$target)){
  local $/;$body=<$file>;close $file;$code='200 OK';
  $type=$target=~/\.html$/?'text/html; charset=utf-8':$target=~/\.css$/?'text/css; charset=utf-8':$target=~/\.js$/?'text/javascript; charset=utf-8':$target=~/\.json$/?'application/json; charset=utf-8':'text/plain; charset=utf-8';
 }
 print $client "HTTP/1.1 $code\r\nContent-Type: $type\r\nContent-Length: ".length($body)."\r\nConnection: close\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\n\r\n";
 print $client $body if !$method||$method ne 'HEAD';
 close $client;
 exit 0;
}
