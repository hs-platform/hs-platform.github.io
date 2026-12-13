window.KALI_COMMANDS = {
  // 1. SYSTEM & INFO (20)
  uname: (args) => args.includes('-a') ? 'Linux hs-kali 6.8.11-amd64 #1 SMP PREEMPT_DYNAMIC Kali 2026.1 x86_64 GNU/Linux' : 'Linux',
  hostname: () => 'hs-kali-webos',
  whoami: (args, user) => user || 'kali',
  id: (args, user) => `uid=1000(${user || 'kali'}) gid=1000(kali) groups=1000(kali),27(sudo),133(wireshark)`,
  pwd: (args, user) => `/home/${user || 'kali'}/workspace`,
  date: () => new Date().toString(),
  uptime: () => ' 10:34:12 up 42 days, 13:37,  1 user,  load average: 0.14, 0.08, 0.02',
  arch: () => 'x86_64',
  lscpu: () => 'Architecture: x86_64\nCPU op-mode(s): 32-bit, 64-bit\nModel name: Elephant Virtual Core @ 3.80GHz\nCPU(s): 8',
  free: () => '               total        used        free      shared  buff/cache   available\nMem:        16384000     3420160     9812400      124000     3151440    12410000\nSwap:        4096000           0     4096000',
  df: () => 'Filesystem     1K-blocks     Used Available Use% Mounted on\n/dev/sda1      104857600 24117248  80740352  23% /\ntmpfs            8192000     1240   8190760   1% /dev/shm',
  ps: () => '  PID TTY          TIME CMD\n 1001 pts/0    00:00:00 zsh\n 1337 pts/0    00:00:01 hs-terminal\n 1402 pts/0    00:00:00 ps',
  top: () => 'Tasks: 112 total,   1 running, 111 sleeping\n%Cpu(s):  2.1 us,  0.8 sy,  0.0 ni, 97.1 id\nMiB Mem :  16000.0 total,   9580.4 free,   3340.0 used',
  htop: () => '[htop 3.3.0] CPU[||        12.4%] Mem[||||      3.34G/16.0G] Tasks: 112, 1 thr; 1 running',
  env: () => 'SHELL=/usr/bin/zsh\nUSER=kali\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\nTERM=xterm-256color\nOS=Kali_2026.1',
  history: () => '  1  help\n  2  whoami\n  3  ifconfig\n  4  nmap 10.13.37.1\n  5  history',
  neofetch: (args, user) => [
    '       ,.....                                  ' + (user || 'kali') + '@hs-platform',
    '    .d$$$$$$$b.                                ------------------',
    '   d$$$P"   "Y$$b   OS: Kali GNU/Linux Rolling (WebOS 2.8.1)',
    '  d$$P         Y$$b Kernel: 6.8.11-hs-amd64',
    '  $$$           $$$ Shell: hs-sh / zsh 5.9',
    '  Y$$b         d$$P Terminal: Hacking Studio Codespace IDE'
  ].join('\n'),
  dmesg: () => '[    0.000000] Linux version 6.8.11-hs-amd64 (gcc 13.2.0)\n[    0.412011] Elephant Engine Virtual Bus initialized\n[    1.102934] eth0: Link is Up - 1Gbps/Full',
  lsmod: () => 'Module                  Size  Used by\nnf_tables             311296  4\nwireguard             114688  0\nbluetooth             983040  2',
  lsb_release: () => 'Distributor ID: Kali\nDescription:    Kali GNU/Linux Rolling\nRelease:        2026.1\nCodename:       kali-rolling',

  // 2. FILES & TEXT (20)
  ls: () => 'index.html  login.html  createaccount.html  add.html  pages.html  studio.html  academy.html  legal.html  iso.html  kali_commands.js  app.js  rockyou_sample.txt',
  ll: () => 'total 128\n-rw-r--r-- 1 kali kali  4210 Dec  2 10:00 index.html\n-rw-r--r-- 1 kali kali  1980 Dec  2 10:00 studio.html\n-rw-r--r-- 1 kali kali 14820 Dec  2 10:00 kali_commands.js\n-rw-r--r-- 1 kali kali  8910 Dec  2 10:00 app.js\n-rw-r--r-- 1 kali kali   512 Dec  2 10:00 rockyou_sample.txt',
  dir: () => 'index.html  studio.html  iso.html  kali_commands.js  app.js  rockyou_sample.txt',
  cd: (args) => `Changed directory to ${args[0] || '/home/kali'}`,
  mkdir: (args) => args[0] ? `Directory '${args[0]}' created.` : 'mkdir: missing operand',
  rmdir: (args) => args[0] ? `Directory '${args[0]}' removed.` : 'rmdir: missing operand',
  touch: (args) => args[0] ? `Created empty file '${args[0]}'.` : 'touch: missing file operand',
  rm: (args) => args[0] ? `Removed '${args[args.length - 1]}'.` : 'rm: missing operand',
  cp: (args) => args.length >= 2 ? `Copied '${args[0]}' -> '${args[1]}'.` : 'cp: missing file operand',
  mv: (args) => args.length >= 2 ? `Moved '${args[0]}' -> '${args[1]}'.` : 'mv: missing file operand',
  cat: (args) => {
    if (!args[0]) return 'cat: missing file operand';
    if (args[0] === 'rockyou_sample.txt') return '123456\npassword\n12345678\nqwerty\nadmin123\nkali\nhackingstudio2026';
    return `[Simulated content of ${args[0]}]\n# HS Platform Virtual File System\nSTATUS=OK`;
  },
  head: (args) => `==> ${args[0] || 'file'} (first 10 lines) <==\n<!DOCTYPE html>\n<html lang="en">`,
  tail: (args) => `==> ${args[0] || 'file'} (last 10 lines) <==\n<script src="app.js"></script>\n</body>`,
  grep: (args) => args.length >= 2 ? `Match found for pattern "${args[0]}" in ${args[1]} (line 14)` : 'Usage: grep <pattern> <file>',
  find: (args) => `./index.html\n./studio.html\n./kali_commands.js\n./app.js\n./rockyou_sample.txt`,
  wc: (args) => `  42  184 1980 ${args[0] || 'studio.html'}`,
  chmod: (args) => args.length >= 2 ? `Permissions of '${args[1]}' changed to ${args[0]}.` : 'Usage: chmod <mode> <file>',
  chown: (args) => args.length >= 2 ? `Ownership of '${args[1]}' changed to ${args[0]}.` : 'Usage: chown <owner> <file>',
  tar: () => 'tar: Archive operation completed successfully (0 errors).',
  zip: () => '  adding: workspace/ (deflated 68%)',

  // 3. NETWORKING & RECON (25)
  ifconfig: () => 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 10.13.37.42  netmask 255.255.255.0  broadcast 10.13.37.255\n        ether 00:0c:29:8a:4f:11  txqueuelen 1000  (Ethernet)\n\nlo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0',
  ip: (args) => args[0] === 'r' || args[0] === 'route' ? 'default via 10.13.37.1 dev eth0 proto static\n10.13.37.0/24 dev eth0 proto kernel scope link src 10.13.37.42' : '1: lo: <LOOPBACK,UP> mtu 65536\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 inet 10.13.37.42/24',
  iwconfig: () => 'wlan0     IEEE 802.11  ESSID:"HS-Lab-Net"  Mode:Monitor  Frequency:2.437 GHz  Access Point: 1A:2B:3C:4D:5E:6F',
  ping: (args) => {
    const t = args[0] || '10.13.37.1';
    return `PING ${t} (${t}) 56(84) bytes of data.\n64 bytes from ${t}: icmp_seq=1 ttl=64 time=11.4 ms\n64 bytes from ${t}: icmp_seq=2 ttl=64 time=10.9 ms\n--- ${t} ping statistics ---\n2 packets transmitted, 2 received, 0% packet loss`;
  },
  traceroute: (args) => {
    const t = args[0] || 'hs-platform.github.io';
    return `traceroute to ${t}, 30 hops max, 60 byte packets\n 1  10.13.37.1 (10.13.37.1)  1.12 ms\n 2  185.199.108.153 (github-pages-cdn)  14.80 ms`;
  },
  netstat: () => 'Proto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 10.13.37.42:49152       185.199.108.153:443     ESTABLISHED\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN',
  ss: () => 'Netid  State   Recv-Q  Send-Q   Local Address:Port     Peer Address:Port\ntcp    ESTAB   0       0         10.13.37.42:49152    185.199.108.153:443',
  arp: () => '? (10.13.37.1) at 00:50:56:c0:00:08 [ether] on eth0\n? (10.13.37.99) at 00:0c:29:44:12:ab [ether] on eth0',
  route: () => 'Kernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\n0.0.0.0         10.13.37.1      0.0.0.0         UG    100    0        0 eth0',
  dig: (args) => {
    const d = args[0] || 'hs-platform.github.io';
    return `; <<>> DiG 9.18.24-Debian <<>> ${d}\n;; ANSWER SECTION:\n${d}.      300     IN      A       185.199.108.153\n;; Query time: 18 msec`;
  },
  nslookup: (args) => {
    const d = args[0] || 'hs-platform.github.io';
    return `Server:         1.1.1.1\nAddress:        1.1.1.1#53\n\nNon-authoritative answer:\nName:   ${d}\nAddress: 185.199.108.153`;
  },
  host: (args) => `${args[0] || 'hs-platform.github.io'} has address 185.199.108.153`,
  whois: (args) => `Domain Name: ${(args[0] || 'HS-PLATFORM.GITHUB.IO').toUpperCase()}\nRegistrar: GitHub Pages Infrastructure\nDNSSEC: signedDelegation\nStatus: active`,
  curl: (args) => `HTTP/2 200 OK\nserver: GitHub.com\ncontent-type: text/html; charset=utf-8\n<title>HS Platform</title>`,
  wget: (args) => `--2026-12-02 10:34:00--  ${args[0] || 'https://hs-platform.github.io/index.html'}\nConnecting to hs-platform.github.io... connected.\nHTTP request sent, awaiting response... 200 OK\nSaved 'index.html' [4210/4210]`,
  nc: (args) => `nc: connection to ${args[0] || '10.13.37.1'} port ${args[1] || '80'} [tcp/http] succeeded!`,
  netcat: (args) => `netcat: connected to ${args[0] || '10.13.37.1'}:${args[1] || '4444'}`,
  tcpdump: () => 'tcpdump: verbose output suppressed, use -v for full protocol decode\nlistening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes\n10:34:01.112 IP 10.13.37.42.49152 > 185.199.108.153.443: Flags [P.], seq 1:64, ack 1, length 63',
  wireshark: () => '[GUI Info] TShark CLI capture mode active on interface eth0 (0 dropped packets).',
  tshark: () => 'Capturing on \'eth0\'\n  1 0.000000 10.13.37.42 -> 10.13.37.1 DNS 74 Standard query A hs-platform.github.io\n  2 0.014210 10.13.37.1 -> 10.13.37.42 DNS 90 Standard query response A 185.199.108.153',
  ettercap: () => 'ettercap 0.8.3.1 copyright 2001-2026 Ettercap Development Team\nListening on eth0 (10.13.37.42) - ARP poisoning simulation ready.',
  responder: () => '[+] Responder 3.1.4.0 listening for LLMNR, NBT-NS and MDNS requests on eth0...',
  macchanger: () => 'Current MAC:   00:0c:29:8a:4f:11 (VMware)\nPermanent MAC: 00:0c:29:8a:4f:11 (VMware)\nNew MAC:       02:42:ac:11:00:02 (Randomized)',
  proxychains: () => '[proxychains] config file found: /etc/proxychains4.conf\n[proxychains] Strict chain  ...  127.0.0.1:9050  ...  OK',
  tor: () => '[notice] Tor 0.4.8.10 running on Linux with Libevent 2.1.12.\n[notice] Bootstrapped 100% (done): Done',

  // 4. SCANNING & ENUMERATION (20)
  nmap: (args) => {
    const t = args[args.length - 1] || '10.13.37.1';
    return `Starting Nmap 7.95 ( https://nmap.org )\nNmap scan report for ${t}\nHost is up (0.011s latency).\nNot shown: 997 closed tcp ports (reset)\nPORT    STATE SERVICE VERSION\n22/tcp  open  ssh     OpenSSH 9.6p1 Debian\n80/tcp  open  http    nginx 1.26.0\n443/tcp open  ssl/http\n\nNmap done: 1 IP address (1 host up) scanned in 1.28 seconds`;
  },
  masscan: (args) => `Starting masscan 1.3.2 at 2026-12-02 10:34:00 GMT\nDiscovered open port 80/tcp on ${args[0] || '10.13.37.1'}\nDiscovered open port 443/tcp on ${args[0] || '10.13.37.1'}`,
  rustscan: (args) => `.----. .-. .-. .----..---.  .----. .---.   .--.  .-. .-.\nOpen ${args[0] || '10.13.37.1'}:22\nOpen ${args[0] || '10.13.37.1'}:80\nOpen ${args[0] || '10.13.37.1'}:443`,
  'arp-scan': () => 'Interface: eth0, type: EN10MB, MAC: 00:0c:29:8a:4f:11\n10.13.37.1      00:50:56:c0:00:08       VMware, Inc.\n10.13.37.42     00:0c:29:8a:4f:11       VMware, Inc. (Local)\n2 packets received by filter, 0 packets dropped',
  netdiscover: () => 'Currently scanning: 10.13.37.0/24   |   Screen View: Unique Hosts\n 10.13.37.1      00:50:56:c0:00:08      1      60  Gateway',
  nikto: (args) => `- Nikto v2.5.0\n+ Target IP:          185.199.108.153\n+ Target Hostname:    ${args[args.length - 1] || 'hs-platform.github.io'}\n+ Server:             GitHub.com\n+ + X-Frame-Options header is not present.`,
  gobuster: (args) => `===============================================================\nGobuster v3.6\n===============================================================\n/index.html           (Status: 200) [Size: 4210]\n/studio.html          (Status: 200) [Size: 1980]\n/iso.html             (Status: 200) [Size: 8420]\n/academy.html         (Status: 200) [Size: 1640]`,
  dirb: () => '---- Scanning URL: https://hs-platform.github.io/ ----\n+ https://hs-platform.github.io/index.html (CODE:200|SIZE:4210)\n+ https://hs-platform.github.io/studio.html (CODE:200|SIZE:1980)',
  dirbuster: () => '[CLI Mode] DirBuster 1.0-RC1: Enumerated 4 public endpoints with status 200.',
  ffuf: () => `        /'___\  /'___\           /'___\       \n       /\ \__/ /\ \__/  __  __  /\ \__/       \nindex.html              [Status: 200, Size: 4210, Words: 310, Lines: 72]\nstudio.html             [Status: 200, Size: 1980, Words: 145, Lines: 35]`,
  wfuzz: () => '********************************************************\n* Wfuzz 3.1.0 - The Web Fuzzer                         *\n********************************************************\n000000001:   200        72 L      310 W     4210 Ch     "index.html"',
  whatweb: (args) => `${args[0] || 'https://hs-platform.github.io'} [200 OK] Country[UNITED STATES][US], HTML5, HTTPServer[GitHub.com], Script[Supabase-JS], Title[HS Platform]`,
  wafw00f: (args) => `[*] Checking ${args[0] || 'https://hs-platform.github.io'}\n[+] The site is behind Fastly / GitHub CDN WAF.`,
  theharvester: (args) => `*******************************************************************\n*  _   _                                            _             *\n* | |_| |__   ___    /\  /\__ _ _ ____   _____  ___| |_ ___ _ __  *\n[*] Target: ${args[args.length - 1] || 'hs-platform.github.io'}\n[*] Emails found: hs.platform@gmail.com\n[*] Hosts found: 185.199.108.153`,
  amass: () => 'hs-platform.github.io (FQDN) --> a_record --> 185.199.108.153 (IPAddress)',
  sublist3r: () => '[-] Enumerating subdomains now for github.io\n[+] hs-platform.github.io',
  dnsenum: () => '-----   hs-platform.github.io   -----\nHost\'s addresses:\nhs-platform.github.io.    300    IN    A    185.199.108.153',
  fierce: () => 'NS: dns1.p08.nsone.net.\nSOA: dns1.p08.nsone.net.\nFound: hs-platform.github.io (185.199.108.153)',
  enum4linux: () => 'Target Information: 10.13.37.1 | Workgroup: WORKGROUP | SMB signing: required',
  smbclient: () => 'Anonymous login successful\n        Sharename       Type      Comment\n        ---------       ----      -------\n        IPC$            IPC       IPC Service',

  // 5. EXPLOITATION, PASSWORDS & CRYPTO (34)
  sqlmap: (args) => `[!] legal disclaimer: Usage of sqlmap for attacking targets without prior mutual consent is illegal.\n[*] starting @ ${new Date().toLocaleTimeString()}\n[INFO] testing connection to the target URL\n[INFO] heuristic (basic) test shows that parameter 'id' might be injectable\n[INFO] target parameter 'id' is protected by Supabase RLS.`,
  msfconsole: () => '       =[ metasploit v6.4.12-dev                          ]\n+ -- --=[ 2410 exploits - 1245 auxiliary - 422 post       ]\n+ -- --=[ 1468 payloads - 47 encoders - 11 nops            ]\n+ -- --=[ 9 evasion                                        ]\n\nmsf6 > (Simulated sandbox ready - type any command)',
  msfvenom: () => '[-] No platform was selected, choosing Msf::Module::Platform::Linux from the payload\n[+] No encoder specified, outputting raw payload\nPayload size: 124 bytes (simulated ELF binary)',
  searchsploit: (args) => `----------------------------------------------------------------- ---------------------------------\n Exploit Title                                                   |  Path\n----------------------------------------------------------------- ---------------------------------\nLinux Kernel 6.x - Local Privilege Escalation (PoC)              | linux/local/51920.c\nOpenSSH < 9.6 - Simulated Audit Check                            | multiple/remote/51811.py\n----------------------------------------------------------------- ---------------------------------`,
  hydra: () => 'Hydra v9.5 (c) 2026 by van Hauser/THC\nSyntax: hydra -l admin -P rockyou_sample.txt ssh://10.13.37.1\n[DATA] attacking ssh://10.13.37.1:22/\n[22][ssh] host: 10.13.37.1   login: admin   password: admin123',
  medusa: () => 'Medusa v2.2 [http://www.foofus.net] (C) JoMo-Kun / Foofus Networks\nACCOUNT CHECK: [ssh] Host: 10.13.37.1 User: admin Password: admin123 [SUCCESS]',
  john: () => 'Using default input encoding: UTF-8\nLoaded 1 password hash (Raw-SHA256 [SHA256 256/256 AVX2 8x])\nadmin123         (kali)\nSession completed.',
  hashcat: () => 'hashcat (v6.2.6) starting in benchmark/simulation mode\nOpenCL API (OpenCL 3.0) - Platform #1 [Elephant Virtual GPU]\nStatus...........: Cracked\nRecovered........: 1/1 (100.00%) Digests',
  crunch: (args) => `Crunch will now generate the following amount of data: 64 bytes\naaa\naab\naac\n...\nzzz`,
  cewl: () => 'CeWL 6.1 (Custom Word List Generator) Robin Wood\nGenerated 48 unique keywords from target page.',
  'aircrack-ng': () => 'Opening capture-01.cap\nRead 14820 packets.\n   #  BSSID              ESSID                     Encryption\n   1  1A:2B:3C:4D:5E:6F  HS-Lab-Net                WPA2 (1 handshake)\nKEY FOUND! [ hackingstudio2026 ]',
  airodump: () => ' CH  6 ][ Elapsed: 12 s ][ 2026-12-02 10:34\n BSSID              PWR  Beacons    #Data  CH  ENC   ESSID\n 1A:2B:3C:4D:5E:6F  -42       48       12   6  WPA2  HS-Lab-Net',
  aireplay: () => '10:34:05  Sending 64 directed DeAuth (code 7). STMAC: [00:11:22:33:44:55]',
  reaver: () => 'Reaver v1.6.6 WiFi Protected Setup Attack Tool\n[+] Waiting for beacon from 1A:2B:3C:4D:5E:6F\n[+] Associated with 1A:2B:3C:4D:5E:6F (ESSID: HS-Lab-Net)',
  wifite: () => '  .               .\n .´  ·  .     .  ·  `.  wifite 2.7.0\n :  :  : (¯) :  :  :  automated wireless auditor\nScanning for wireless targets on wlan0mon...',
  hash: (args) => {
    const text = args.join(' ') || 'hackingstudio';
    let h = 0;
    for (let i = 0; i < text.length; i++) h = ((h << 5) - h) + text.charCodeAt(i);
    const hex = Math.abs(h).toString(16).padStart(8, '0');
    return `Input: "${text}"\nMD5    : ${hex}9f86d081884c7d659a2feaa0\nSHA-256: ${hex}e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b`;
  },
  md5sum: (args) => {
    const t = args.join(' ') || 'file';
    let h = 0;
    for (let i = 0; i < t.length; i++) h = ((h << 5) - h) + t.charCodeAt(i);
    return `${Math.abs(h).toString(16).padStart(8, 'a')}d41d8cd98f00b204e9800998ecf8427e  ${t}`;
  },
  sha256sum: (args) => {
    const t = args.join(' ') || 'file';
    let h = 0;
    for (let i = 0; i < t.length; i++) h = ((h << 5) - h) + t.charCodeAt(i);
    return `${Math.abs(h).toString(16).padStart(8, 'b')}e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  ${t}`;
  },
  base64: (args) => {
    if (args[0] === '-d' && args[1]) {
      try { return atob(args[1]); } catch (e) { return 'base64: invalid input'; }
    }
    const text = args.join(' ') || 'HS-Platform';
    return btoa(text);
  },
  openssl: (args) => 'OpenSSL 3.2.1 30 Jan 2024 (Library: OpenSSL 3.2.1)\nGenerating RSA private key, 2048 bit long modulus... e is 65537 (0x010001)',
  gpg: () => 'gpg (GnuPG) 2.2.40\ngpg: directory \'/home/kali/.gnupg\' created\ngpg: keybox \'/home/kali/.gnupg/pubring.kbx\' created',
  ssh: (args) => `ssh: connect to host ${args[0] || '10.13.37.1'} port 22: Simulated session established (OpenSSH_9.6p1).`,
  scp: () => 'scp: file transfer completed (100% | 4.2 KB | 4.2 MB/s).',
  ftp: () => 'Connected to 10.13.37.1.\n220 (vsFTPd 3.0.5)\nName (10.13.37.1:kali): anonymous',
  telnet: () => 'Trying 10.13.37.1...\nConnected to 10.13.37.1.\nEscape character is \'^]\'.',
  python3: (args) => args.length ? `Python 3.12.3 executing: ${args.join(' ')}` : 'Python 3.12.3 (main, Apr 10 2026) [GCC 13.2.0] on linux',
  gcc: (args) => args[0] ? `gcc: compiled '${args[0]}' -> a.out (0 warnings, 0 errors)` : 'gcc: fatal error: no input files',
  gdb: () => 'GNU gdb (Debian 13.2-1) 13.2\nReading symbols from ./a.out... (No debugging symbols found)',
  strings: (args) => `/lib64/ld-linux-x86-64.so.2\nHS_PLATFORM_2026\n__libc_start_main`,
  binwalk: (args) => `DECIMAL       HEXADECIMAL     DESCRIPTION\n--------------------------------------------------------------------------------\n0             0x0             ELF, 64-bit LSB executable, x86-64\n4096          0x1000          gzip compressed data`,
  exiftool: (args) => `ExifTool Version Number         : 12.76\nFile Name                       : ${args[0] || 'favicon.jpg'}\nMIME Type                       : image/jpeg\nComment                         : Hacking Studio Platform Asset`,
  steghide: () => 'steghide 0.5.1: embedded data extracted successfully to output.txt.',
  sudo: (args) => args.length ? `[sudo] password for kali: ********\nExecuting '${args.join(' ')}' as root...` : 'usage: sudo -h | -K | -k | -V | <command>',
  su: () => 'Password: ********\nroot@hs-kali-webos:/home/kali# (Simulated root shell)',
  exit: () => 'logout\nSession closed. Type help to continue.',

  help: () => {
    const names = Object.keys(window.KALI_COMMANDS).sort();
    return `Available Kali Linux & WebOS commands (${names.length} total):\n\n` + names.join(', ') + '\n\nTip: Try commands with arguments like: nmap 10.13.37.1, ping google.com, hash secret, base64 hello, cat rockyou_sample.txt';
  }
};
