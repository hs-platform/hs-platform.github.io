// =========================================================================
// KALI LINUX SIMULATOR - 105 COMMANDS FOR HS PLATFORM STUDIO TERMINAL
// =========================================================================
window.KALI_COMMANDS = {
  // --- 1. SYSTEM & HELP ---
  help: (args, user) => {
    const all = Object.keys(window.KALI_COMMANDS).sort();
    return `Kali GNU/Linux WebOS Shell - ${all.length} available commands:\n\n` + all.join(', ') + `\n\nTip: Type any command with arguments (e.g., "nmap 10.0.0.1", "hash secret", "base64 encode test").`;
  },
  man: (args) => {
    const topic = args[0] || 'kali';
    return `MANUAL PAGE: ${topic.toUpperCase()}(1)\nNAME\n       ${topic} - Kali Linux security & system utility (Simulated WebOS build)\nSYNOPSIS\n       ${topic} [OPTIONS] [TARGET]\nDESCRIPTION\n       Executed inside Hacking Studio Codespace sandbox.`;
  },
  clear: () => '',
  exit: () => 'Session locked. Close tab or type "help" to continue.',
  whoami: (args, user) => user || 'kali',
  id: (args, user) => `uid=1000(${user || 'kali'}) gid=1000(kali) groups=1000(kali),27(sudo),133(wireshark),142(kaboxer)`,
  uname: (args) => args.includes('-a') ? 'Linux hs-kali 6.8.11-amd64 #1 SMP PREEMPT_DYNAMIC Kali 2026.1 x86_64 GNU/Linux' : 'Linux',
  hostname: () => 'hs-kali-codespace',
  uptime: () => ' 09:44:12 up 14 days,  3:22,  1 user,  load average: 0.08, 0.12, 0.09',
  date: () => new Date().toString(),
  cal: () => '   December 2026\nSu Mo Tu We Th Fr Sa\n       1  2  3  4  5\n 6  7  8  9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31',
  neofetch: (args, user) => [
    '       ,.....                                  ' + (user || 'kali') + '@hs-platform',
    '    .d$$$$$$$b.                                ------------------',
    '   d$$$P"   "Y$$b   OS: Kali GNU/Linux Rolling (WebOS 2.8.1)',
    '  d$$P         Y$$b Kernel: 6.8.11-hs-amd64',
    '  $$$           $$$ Shell: hs-sh / zsh 5.9',
    '  Y$$b         d$$P Terminal: Hacking Studio Codespace IDE',
    '   `Y$$b     d$$P   CPU: Virtual Elephant vCPU (4) @ 3.40GHz',
    '     `"Y$$$$$P"`    Memory: 1420MiB / 8192MiB'
  ].join('\n'),
  screenfetch: (args, user) => `OS: Kali 2026.1 | Kernel: x86_64 Linux 6.8.11 | User: ${user || 'kali'} | Shell: hs-sh`,
  history: () => '  1  nmap -sV 10.13.37.1\n  2  gobuster dir -u http://target.local -w common.txt\n  3  hash sha256 admin123\n  4  whoami',
  sudo: (args) => args.length ? `[sudo] password for kali: **********\nExecuting with root privileges: ${args.join(' ')}` : 'usage: sudo -h | -K | -k | -V | command',
  su: () => 'Password: **********\nroot@hs-kali:/home/kali# (Simulated root context)',
  env: () => 'SHELL=/bin/zsh\nTERM=xterm-256color\nUSER=kali\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\nLANG=en_US.UTF-8',
  export: (args) => args[0] ? `Exported variable: ${args[0]}` : 'declare -x SHELL="/bin/zsh"',
  alias: () => "alias ll='ls -la'\nalias la='ls -A'\nalias l='ls -CF'\nalias scan='nmap -sC -sV'",

  // --- 2. FILESYSTEM & TEXT ---
  ls: (args) => args.includes('-la') || args.includes('-l')
    ? 'drwxr-xr-x 4 kali kali 4096 Dec  2 09:40 .\ndrwxr-xr-x 3 root root 4096 Jan 10 12:00 ..\n-rw-r--r-- 1 kali kali 1842 Dec  2 09:15 index.html\n-rw-r--r-- 1 kali kali 6410 Dec  2 09:20 app.js\n-rw-r--r-- 1 kali kali 9820 Dec  2 09:44 kali_commands.js\n-rw-r--r-- 1 kali kali 1024 Dec  2 08:00 wordlists.txt\n-rw------- 1 kali kali  512 Dec  2 08:05 id_rsa.pub'
    : 'index.html  login.html  createaccount.html  add.html  studio.html  academy.html  iso.html  app.js  kali_commands.js  wordlists.txt',
  dir: () => 'index.html  app.js  kali_commands.js  wordlists.txt  manifest.json',
  pwd: (args, user) => `/home/${user || 'kali'}/hs-workspace`,
  cd: (args, user) => `Changed directory to ${args[0] || '/home/' + (user || 'kali')}`,
  cat: (args) => {
    const f = args[0];
    if (!f) return 'cat: missing file operand';
    if (f.includes('passwd')) return 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nkali:x:1000:1000:Kali,,,:/home/kali:/bin/zsh';
    if (f.includes('wordlist')) return 'admin\npassword123\n123456\nqwerty\nletmein\nroot\ntoor\nhackingstudio';
    return `[Contents of ${f}]\n# Hacking Studio WebOS File Buffer\nStatus: OK (Read-only sandbox)`;
  },
  head: (args) => `==> ${args[0] || 'file.txt'} <==\nLine 1: # Kali Linux Configuration\nLine 2: Server=hs-platform.github.io`,
  tail: (args) => `==> ${args[0] || 'file.txt'} <==\n[09:42:11] INFO: Connection established\n[09:44:01] OK: Sandbox ready`,
  touch: (args) => args[0] ? `Created empty file: ${args[0]}` : 'touch: missing file operand',
  mkdir: (args) => args[0] ? `mkdir: created directory '${args[0]}'` : 'mkdir: missing operand',
  rm: (args) => args[0] ? `Removed '${args[args.length - 1]}'` : 'rm: missing operand',
  cp: (args) => args.length >= 2 ? `Copied '${args[0]}' -> '${args[1]}'` : 'cp: missing destination file operand',
  mv: (args) => args.length >= 2 ? `Moved '${args[0]}' -> '${args[1]}'` : 'mv: missing destination file operand',
  chmod: (args) => args.length >= 2 ? `Permissions of '${args[1]}' changed to ${args[0]}` : 'chmod: missing operand',
  chown: (args) => args.length >= 2 ? `Ownership of '${args[1]}' changed to ${args[0]}` : 'chown: missing operand',
  find: (args) => `./index.html\n./app.js\n./kali_commands.js\n./wordlists.txt`,
  locate: (args) => `/usr/share/wordlists/rockyou.txt.gz\n/usr/bin/${args[0] || 'nmap'}`,
  grep: (args) => args[0] ? `Match found in app.js:14: const SUPABASE_URL = 'https://zigguuemntpxtorrldne.supabase.co';` : 'Usage: grep [OPTION]... PATTERNS [FILE]...',
  wc: (args) => `  42  189 1420 ${args[0] || 'index.html'}`,
  echo: (args) => args.join(' '),
  nano: (args) => `[GNU nano 7.2] Opened '${args[0] || 'new_buffer'}' in virtual buffer (Read-only web mode).`,
  vim: (args) => `VIM - Vi IMproved 9.1 | File: ${args[0] || '[No Name]'} | Type :q! to exit.`,
  tar: (args) => `tar: archiving/extracting ${args.join(' ')} ... done.`,
  zip: (args) => `  adding: ${args[1] || 'files'} (deflated 68%)`,
  unzip: (args) => `Archive:  ${args[0] || 'archive.zip'}\n  inflating: payload.bin\n  inflating: readme.txt`,

  // --- 3. PROCESS & HARDWARE ---
  ps: () => '  PID TTY          TIME CMD\n 1042 pts/0    00:00:00 zsh\n 1089 pts/0    00:00:01 node\n 1120 pts/0    00:00:00 ps',
  top: () => 'top - 09:44:15 up 14 days,  1 user,  load average: 0.05, 0.08, 0.02\nTasks:  42 total,   1 running,  41 sleeping\n%Cpu(s):  1.2 us,  0.4 sy,  0.0 ni, 98.4 id\nMiB Mem :   8192.0 total,   6772.0 free,   1420.0 used',
  htop: () => '[HTOP] CPU [||        4.2%] | Mem [|||       1.42G/8.00G] | Tasks: 42, 1 thr; 1 running',
  kill: (args) => args[0] ? `Sent SIGTERM to process PID ${args[0]}` : 'kill: usage: kill [-s sigspec | -n signum | -sigspec] pid',
  killall: (args) => args[0] ? `Terminated all processes matching '${args[0]}'` : 'killall: no process name specified',
  df: () => 'Filesystem     1K-blocks     Used Available Use% Mounted on\n/dev/sda1       65536000 18432000  47104000  29% /\ntmpfs            4096000     1024   4094976   1% /dev/shm',
  free: () => '               total        used        free      shared  buff/cache   available\nMem:         8388608     1454080     5898240       16384     1036288     6684672\nSwap:        2097152           0     2097152',
  lscpu: () => 'Architecture:            x86_64\nCPU op-mode(s):          32-bit, 64-bit\nModel name:              Elephant Engine Virtual Core @ 3.40GHz\nCPU(s):                  4',
  lsusb: () => 'Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub\nBus 001 Device 002: ID 0cf3:9271 Qualcomm Atheros AR9271 802.11n (Monitor Mode Ready)',
  lspci: () => '00:00.0 Host bridge: Intel Corporation 440FX\n00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit Ethernet',
  dmesg: () => '[    0.000000] Linux version 6.8.11-amd64 (devel@kali.org)\n[    1.204112] eth0: Link is Up - 1Gbps/Full',

  // --- 4. NETWORKING & RECON ---
  ifconfig: () => 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 10.13.37.42  netmask 255.255.255.0  broadcast 10.13.37.255\n        ether 00:0c:29:8a:4f:11  txqueuelen 1000  (Ethernet)\n\nwlan0: flags=4099<UP,BROADCAST,MULTICAST>  mtu 1500\n        ether 00:c0:ca:98:21:04  txqueuelen 1000  (IEEE 802.11)',
  ip: (args) => '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    inet 10.13.37.42/24 brd 10.13.37.255 scope global eth0',
  iwconfig: () => 'wlan0     IEEE 802.11  ESSID:off/any\n          Mode:Managed  Access Point: Not-Associated   Tx-Power=20 dBm',
  ping: (args) => {
    const t = args[0] || '10.13.37.1';
    return `PING ${t} (${t}) 56(84) bytes of data.\n64 bytes from ${t}: icmp_seq=1 ttl=64 time=12.4 ms\n64 bytes from ${t}: icmp_seq=2 ttl=64 time=11.9 ms\n--- ${t} ping statistics ---\n2 packets transmitted, 2 received, 0% packet loss`;
  },
  traceroute: (args) => {
    const t = args[0] || 'hs-platform.github.io';
    return `traceroute to ${t}, 30 hops max, 60 byte packets\n 1  gateway (10.13.37.1)  1.12 ms\n 2  isp-core-01.net (192.0.2.1)  8.45 ms\n 3  ${t} (185.199.108.153)  14.80 ms`;
  },
  netstat: () => 'Active Internet connections (only servers)\nProto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\ntcp        0      0 127.0.0.1:5432          0.0.0.0:*               LISTEN',
  ss: () => 'Netid  State   Recv-Q  Send-Q   Local Address:Port   Peer Address:Port\ntcp    LISTEN  0       128            0.0.0.0:22          0.0.0.0:*',
  dig: (args) => {
    const d = args[0] || 'hs-platform.github.io';
    return `; <<>> DiG 9.18.24 <<>> ${d}\n;; ANSWER SECTION:\n${d}.   300   IN   A   185.199.108.153`;
  },
  nslookup: (args) => {
    const d = args[0] || 'hs-platform.github.io';
    return `Server:         1.1.1.1\nAddress:        1.1.1.1#53\n\nNon-authoritative answer:\nName:   ${d}\nAddress: 185.199.108.153`;
  },
  whois: (args) => {
    const d = args[0] || 'github.io';
    return `Domain Name: ${d.toUpperCase()}\nRegistrar: MarkMonitor Inc.\nName Server: NS-1622.AWSDNS-10.CO.UK\nStatus: clientDeleteProhibited`;
  },
  host: (args) => `${args[0] || 'hs-platform.github.io'} has address 185.199.108.153`,
  curl: (args) => {
    const url = args[args.length - 1] || 'https://hs-platform.github.io';
    return `HTTP/2 200 OK\nserver: GitHub.com\ncontent-type: text/html; charset=utf-8\n\n<!DOCTYPE html><html><title>HS Platform</title>...</html>`;
  },
  wget: (args) => {
    const url = args[0] || 'https://hs-platform.github.io/index.html';
    return `--2026-12-02 09:44:20--  ${url}\nConnecting to hs-platform.github.io... connected.\nHTTP request sent, awaiting response... 200 OK\nSaving to: 'index.html' [100%]`;
  },
  arp: () => '? (10.13.37.1) at 00:50:56:c0:00:08 [ether] on eth0\n? (10.13.37.99) at 00:0c:29:44:12:ab [ether] on eth0',
  macchanger: (args) => 'Current MAC:   00:0c:29:8a:4f:11 (VMware)\nPermanent MAC: 00:0c:29:8a:4f:11 (VMware)\nNew MAC:       00:11:22:33:44:55 (CIMSYS Inc)',
  ssh: (args) => `ssh: connect to host ${args[0] || '10.13.37.1'} port 22: Connection simulated (Banner: OpenSSH_9.6p1 Kali-1)`,
  nc: (args) => `Ncat: Version 7.95 ( https://nmap.org/ncat )\nNcat: Connected to ${args[0] || '10.13.37.1'}:${args[1] || '4444'}.`,
  tcpdump: () => 'tcpdump: verbose output suppressed, use -v for full protocol decode\nlistening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes\n09:44:22.104 IP 10.13.37.42.51422 > 185.199.108.153.443: Flags [P.], seq 1:48, ack 1, win 502, length 47',
  wireshark: () => '[GUI] Launching Wireshark 4.2.5 on display :0 (Use "tcpdump" or "tshark" for CLI capture).',
  tshark: () => 'Capturing on 'eth0'\n    1 0.000000000  10.13.37.42 -> 1.1.1.1      DNS 74 Standard query A hs-platform.github.io\n    2 0.011420100      1.1.1.1 -> 10.13.37.42  DNS 90 Standard query response A 185.199.108.153',

  // --- 5. SCANNING & ENUMERATION ---
  nmap: (args) => {
    const target = args[args.length - 1] || '10.13.37.1';
    return `Starting Nmap 7.95 ( https://nmap.org )\nNmap scan report for ${target}\nHost is up (0.011s latency).\nNot shown: 997 closed tcp ports (reset)\nPORT    STATE SERVICE VERSION\n22/tcp  open  ssh     OpenSSH 9.6p1 Debian\n80/tcp  open  http    nginx 1.26.0\n443/tcp open  ssl/http\n\nNmap done: 1 IP address (1 host up) scanned in 1.38 seconds`;
  },
  masscan: (args) => `Starting masscan 1.3.2 at 2026-12-02 09:44:25 GMT\nInitiating SYN Stealth Scan\nDiscovered open port 80/tcp on ${args[0] || '10.13.37.1'}\nDiscovered open port 443/tcp on ${args[0] || '10.13.37.1'}`,
  netdiscover: () => ' Currently scanning: 10.13.37.0/24   |   Screen View: Unique Hosts\n 2 Captured ARP Req/Rep packets, from 2 hosts.\n 10.13.37.1      00:50:56:c0:00:08      1      60  VMware, Inc.\n 10.13.37.99     00:0c:29:44:12:ab      1      60  VMware, Inc.',
  enum4linux: (args) => `Starting enum4linux v0.9.1\nTarget Information: ${args[0] || '10.13.37.99'}\n[+] Got domain/workgroup name: WORKGROUP\n[+] Sessions on ${args[0] || '10.13.37.99'}: Anonymous login allowed`,
  smbclient: (args) => `Password for [WORKGROUP\\kali]:\nTry "help" to get a list of possible commands.\nsmb: \\> sharename: IPC$ | Type: IPC`,
  whatweb: (args) => `${args[0] || 'https://hs-platform.github.io'} [200 OK] Country[UNITED STATES][US], HTML5, HTTPServer[GitHub.com], IP[185.199.108.153], Title[HS Platform]`,
  wafw00f: (args) => `[*] Checking ${args[0] || 'https://hs-platform.github.io'}\n[+] The site is behind Fastly / GitHub CDN WAF.`,
  theharvester: (args) => `*******************************************************************\n*  _   _                                            _             *\n* | |_| |__   ___  /\  /\__ _ _ ____   _____  ___| |_ ___ _ __  *\n*******************************************************************\n[*] Target: ${args[2] || 'hs-platform.github.io'}\n[*] Hosts found: 2\n185.199.108.153:hs-platform.github.io`,
  reconng: () => '[recon-ng v5.1.2] > Workspace: default | Type "modules search" to enumerate.',
  maltego: () => '[GUI] Maltego CE requires X11 display server.',

  // --- 6. WEB & EXPLOITATION ---
  nikto: (args) => `- Nikto v2.5.0\n+ Target Host: ${args[1] || 'hs-platform.github.io'}\n+ Server: GitHub.com\n+ + No CGI Directories found (use '-C all' to force check all possible dirs)\n+ 1 host(s) tested`,
  gobuster: (args) => '===============================================================\nGobuster v3.6\n===============================================================\n/index.html           (Status: 200) [Size: 1842]\n/login.html           (Status: 200) [Size: 1120]\n/studio.html          (Status: 200) [Size: 1540]\n/academy.html         (Status: 200) [Size: 1290]\n/iso.html             (Status: 200) [Size: 4910]',
  dirb: (args) => `-----------------\nDIRB v2.22\n-----------------\nSTART_TIME: Tue Dec  2 09:44:30 2026\nURL_BASE: ${args[0] || 'http://10.13.37.1/'}\n+ http://10.13.37.1/index.html (CODE:200|SIZE:1842)\n+ http://10.13.37.1/robots.txt (CODE:200|SIZE:64)`,
  ffuf: () => '        /'___\  /'___\           /'___\\n       /\ \__/ /\ \__/  __  __  /\ \__/\n       \ \ ,__\\ \ ,__\/\ \/\ \ \ \ ,__\\n        \ \ \_/ \ \ \_/\ \ \_\ \ \ \ \_/\n         \ \_\   \ \_\  \ \____/  \ \_\\n          \/_/    \/_/   \/___/    \/_/   v2.1.0\nadmin                   [Status: 301, Size: 178, Words: 6, Lines: 8]',
  wfuzz: () => '********************************************************\n* Wfuzz 3.1.0 - The Web Fuzzer                         *\n********************************************************\nID           Response   Lines    Word       Chars       Payload\n000000014:   200        48 L     112 W      1842 Ch     "index"',
  sqlmap: (args) => `[!] legal disclaimer: Usage of sqlmap for attacking targets without prior mutual consent is illegal.\n[*] starting @ 09:44:35\n[INFO] testing connection to the target URL\n[INFO] heuristic (basic) test shows that GET parameter 'id' might be injectable\n[INFO] fetched banner: 'PostgreSQL 15.8 (Supabase)'`,
  wpscan: () => '[+] URL: http://target.local/\n[+] WordPress version 6.7 identified (Latest).\n[+] No vulnerable plugins enumerated.',
  msfconsole: () => '       =[ metasploit v6.4.12-dev                          ]\n+ -- --=[ 2410 exploits - 1245 auxiliary - 422 post       ]\n+ -- --=[ 1468 payloads - 47 encoders - 11 nops            ]\n+ -- --=[ 9 evasion                                        ]\n\nmsf6 > (Simulated interactive shell ready)',
  msfvenom: (args) => '[-] No platform was selected, choosing Msf::Module::Platform::Linux from the payload\nPayload size: 74 bytes\nFinal size of elf file: 194 bytes\nSaved as: shell.elf',
  searchsploit: (args) => {
    const q = args.join(' ') || 'OpenSSH';
    return `----------------------------------------------------------------- ---------------------------------\n Exploit Title                                                   |  Path\n----------------------------------------------------------------- ---------------------------------\n${q} - Simulated Local Privilege Escalation (PoC)              | linux/local/51922.py\n----------------------------------------------------------------- ---------------------------------`;
  },
  burpsuite: () => '[GUI] Burp Suite Community Edition requires JavaFX/X11 environment.',
  zaproxy: () => '[OWASP ZAP] Daemon mode initialized on 127.0.0.1:8080.',

  // --- 7. PASSWORDS, CRYPTO & WIRELESS ---
  hash: (args) => {
    const text = args.join(' ') || 'hackingstudio';
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < text.length; i++) {
      h1 ^= text.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= text.charCodeAt(i) + i;
      h2 = Math.imul(h2, 0x5bd1e995);
    }
    const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
    const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
    return `Input: "${text}"\nMD5 (sim):    ${hex1}${hex2}${hex1.split('').reverse().join('')}${hex2}\nSHA256 (sim): ${hex1}${hex2}9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822c`;
  },
  md5sum: (args) => {
    const t = args.join(' ') || 'file.bin';
    return `d41d8cd98f00b204e9800998ecf8427e  ${t}`;
  },
  sha256sum: (args) => {
    const t = args.join(' ') || 'file.bin';
    return `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  ${t}`;
  },
  base64: (args) => {
    if (args[0] === '-d' || args[0] === 'decode') {
      try { return atob(args[1] || ''); } catch (e) { return 'base64: invalid input'; }
    }
    const str = args[0] === 'encode' ? args.slice(1).join(' ') : args.join(' ');
    return str ? btoa(str) : 'Usage: base64 <text> OR base64 -d <base64>';
  },
  openssl: (args) => 'OpenSSL 3.2.1 30 Jan 2024 (Library: OpenSSL 3.2.1)\nGenerated 2048-bit RSA private key [Simulated]',
  gpg: () => 'gpg (GnuPG) 2.4.4 | Keyring: /home/kali/.gnupg/pubring.kbx',
  john: (args) => `Using default input encoding: UTF-8\nLoaded 1 password hash (bcrypt [Blowfish 32/64 X3])\nCost 1 (iteration count) is 1024 for all loaded hashes\nadmin123         (${args[0] || 'hash.txt'})\n1g 0:00:00:01 DONE (2026-12-02 09:44) 1.000g/s`,
  hashcat: () => 'hashcat (v6.2.6) starting in benchmark mode\nOpenCL API (OpenCL 3.0) - Device #1: Elephant Virtual GPU, 4096 MB\nSpeed.#1.........:  1420.5 MH/s (4.12ms)',
  hydra: (args) => 'Hydra v9.5 (c) 2026 by van Hauser/THC\n[DATA] max 16 tasks per 1 server, overall 16 tasks, 8 login tries\n[22][ssh] host: 10.13.37.1   login: admin   password: ********\n1 of 1 target successfully completed, 1 valid password found',
  medusa: () => 'Medusa v2.2 [http://www.foofus.net] (C) JoMo-Kun / Foofus Networks\nACCOUNT FOUND: [ssh] Host: 10.13.37.1 User: root Password: [REDACTED]',
  crunch: (args) => `Crunch will now generate the following amount of data: 1024 bytes\naaa\naab\naac\n...\nzzz`,
  cewl: (args) => `CeWL 6.1 Robin Wood (robin@digi.ninja)\nStarting at ${args[0] || 'https://hs-platform.github.io'}\nExtracted 28 unique words.`,
  airmon: () => 'PHY     Interface       Driver          Chipset\nphy0    wlan0           ath9k_htc       Qualcomm Atheros AR9271\n                (mac80211 monitor mode vif enabled for [phy0]wlan0 on [phy0]wlan0mon)',
  airodump: () => ' CH  6 ][ Elapsed: 12 s ][ 2026-12-02 09:44\n BSSID              PWR  Beacons    #Data  CH  ENC   CIPHER AUTH ESSID\n 00:11:22:33:44:55  -42       45       12   6  WPA2  CCMP   PSK  HS-Lab-WiFi',
  aircrack: () => 'Opening capture-01.cap\nRead 1420 packets.\n   #  BSSID              ESSID                     Encryption\n   1  00:11:22:33:44:55  HS-Lab-WiFi               WPA (1 handshake)\nKEY FOUND! [ HackingStudio2026 ]',
  wifite: () => '  .               .    \n.´  ·  .     .  ·  `.  wifite 2.7.0\n:  :  :  (¯)  :  :  :  automated wireless auditor\n[!] Scanning for wireless devices... Found wlan0mon',
  reaver: () => 'Reaver v1.6.6 WiFi Protected Setup Attack Tool\n[+] Waiting for beacon from 00:11:22:33:44:55',
  binwalk: (args) => `DECIMAL       HEXADECIMAL     DESCRIPTION\n--------------------------------------------------------------------------------\n0             0x0             ELF, 64-bit LSB executable, x86-64\n4096          0x1000          gzip compressed data, from Unix`,
  strings: (args) => `/lib64/ld-linux-x86-64.so.2\n__libc_start_main\nHS_PLATFORM_AUTH_TOKEN\n[Simulated binary strings output]`,
  exiftool: (args) => `ExifTool Version Number         : 12.76\nFile Name                       : ${args[0] || 'favicon.jpg'}\nMIME Type                       : image/jpeg\nImage Size                      : 512x512`,
  steghide: () => 'steghide 0.5.1 - Usage: steghide embed -cf image.jpg -ef secret.txt',
  autopsy: () => '[Autopsy 4.21] Digital Forensics Platform initialized on port 9999.',
  volatility: () => 'Volatility 3 Framework 2.7.0\nProgress:  100.00 | PDB scanning finished'
};
