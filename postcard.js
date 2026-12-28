window.firstPostcard = async function ({photo, dolphin, title, date, line, footer}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  const c = canvas.getContext('2d'), tau = Math.PI * 2;
  const ink = '#174e56', sea = '#308785', red = '#df674e', ivory = '#fff8e6';
  const kai = 'Kaiti SC, STKaiti, KaiTi, FZKai-Z03, Noto Serif SC, serif';
  c.lineCap = c.lineJoin = 'round';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.imageSmoothingQuality = 'high';
  const draw = (d, fill, stroke, width = 3) => {
    const p = typeof d === 'string' ? new Path2D(d) : d;
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
  };
  const dot = (x, y, r, ...args) => {
    const p = new Path2D();
    p.arc(x, y, r, 0, tau);
    draw(p, ...args);
  };
  const at = (x, y, angle, fn) => {
    c.save(); c.translate(x, y); c.rotate(angle); fn(); c.restore();
  };
  const write = (s, font, x, y, width, color = ink) => {
    c.font = font; c.fillStyle = color; c.fillText(s, x, y, width);
  };
  const star = (x, y, size, color = red) => at(x, y, .12, () => {
    c.scale(size, size);
    draw('M0 -1Q.06 -.1 .75 0Q.1 .09 0 1Q-.08 .08 -.75 0Q-.08 -.09 0 -1', color);
  });
  let seed = 1121;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // Warm stock and the coastline printed behind the photograph.
  const sky = c.createLinearGradient(0, 450, 0, 950);
  sky.addColorStop(0, ivory);
  sky.addColorStop(1, '#cce6d9');
  c.fillStyle = sky; c.fillRect(0, 0, 1080, 1440);
  draw('M0 871Q112 859 265 900L908 881L1080 869V1440H0Z', '#8bc8bb');
  draw('M0 895Q142 950 331 948L802 970Q916 920 1080 953V1440H0Z', '#55aba4');
  draw('M0 1070Q216 1027 337 1100L786 1077Q986 1061 1080 1000V1440H0Z', '#358e90');
  draw('M0 1138Q148 1193 375 1156L769 1163Q961 1184 1080 1125V1440H0Z', '#216e78');
  draw('M0 1208Q212 1263 508 1228T1080 1212V1440H0Z', '#175966');
  for (let i = 0; i < 120; i++) {
    at(rand()*1080, 876+rand()*356, rand()*.15-.075, () => {
      c.scale(.18+rand()*1.4, 1); c.globalAlpha = .25+rand()*.55;
      draw('M0 0Q15 -3 38 0Q16 2 0 0', ivory);
    });
  }
  draw('M-7 815L26 821L63 815L114 833L126 855L152 861L169 878L141 880L153 894L0 912Z', ink);
  draw('M39 828L49 707H81L95 834Z', ivory, ink, 4);
  draw('M46 735H83L86 764H44Z M42 791H89L92 815H40Z', red);
  draw('M38 707H92M48 705V675H82V705M65 650V661M43 675L65 658L88 675Z M62 829V813H72V829M61 747V752', null, ink, 5);
  draw('M37 706V695H93V706M43 695V706M87 695V706',null,ink,2);
  draw('M10 857L33 841L47 847M26 889L72 873L81 864L103 860M94 838L113 847L116 856',null,sea,3);
  dot(65, 690, 7, '#ffbe56');
  draw('M95 685L141 669M96 694L126 698', null, red);
  for (const [x,y,s] of [[985,467,1],[948,526,.54],[1022,559,.43],[105,595,.7]]) {
    at(x,y,-.23,()=>{ c.scale(s,s); draw('M-47 -13Q-20 -20 0 1Q14 -21 49 -15Q17 -13 0 9Q-16 -11 -47 -13', ink); });
  }
  // A sun-and-waves postmark, with the date supplied by the page.
  at(976,157,.18,()=>{
    c.scale(.95,.95);
    dot(0,0,86,null,red,4);
    dot(0,0,78,null,red,1.8);
    draw('M-26 -22A26 26 0 0 1 26 -22Z',red);
    draw('M-55 -22H55M0 -57V-68M-27 -51L-32 -60M27 -51L32 -60M39 -39L50 -47M-39 -39L-50 -47',null,red);
    write(date,'bold 24px Georgia, serif',0,1,136,red);
    for(let i=0;i<3;i++) at(0,21+i*12,0,()=>{
      c.scale(1-.1*i,1); draw('M-59 0Q-46 -10 -30 0T0 0T30 0T59 0',null,red);
    });
    star(0,61,7);
  });
  const chars = Array.from(title), step = Math.min(116, 330 / Math.max(1, chars.length));
  chars.forEach((ch,i) => at(96,197+step*i,i%2?.02:-.08,()=>{
    write(ch,'bold '+Math.round(step*.94)+'px '+kai,0,0,122);
  }));
  draw('M55 94Q95 69 128 91Q110 87 95 97Q75 87 55 94', red);
  const end = Math.min(524, 221+step*(chars.length-.5));
  star(91,83,22); star(136,end,18); star(107,end+24,9);
  for (const [x,y,r] of [[943,715,10],[977,674,16],[1019,709,6]]) {
    dot(x,y,r,null,sea,2); dot(x-r*.28,y-r*.3,r*.18,ivory);
  }
  star(1018,626,16,sea);
  // Grain belongs to the paper only. Keep every pixel of the source print in frame.
  const grain = document.createElement('canvas');
  grain.width = grain.height = 190;
  const tile = grain.getContext('2d'), stock = tile.createImageData(190,190);
  for (let i=0;i<stock.data.length;i+=4) {
    const v = (rand()+rand()-1)*18;
    stock.data.fill(v>0?255:0,i,i+3);
    stock.data[i+3] = Math.abs(v);
  }
  tile.putImageData(stock,0,0);
  c.fillStyle = c.createPattern(grain,'repeat');
  c.fillRect(0,0,1080,1440);
  at(540,650,-.026,()=>{
    c.shadowColor='#203c3c42'; c.shadowBlur=32; c.shadowOffsetY=16;
    c.fillStyle='#fffdf5'; c.fillRect(-356,-588,712,1176);
    c.shadowColor='transparent';
    const scale = Math.min(668/photo.naturalWidth,1064/photo.naturalHeight);
    const w = photo.naturalWidth*scale, h = photo.naturalHeight*scale;
    c.drawImage(photo,-w/2,-34-h/2,w,h);
    write(line,'bold 38px '+kai,0,543,642);
    at(0,-596,.035,()=>{
      c.globalAlpha=.82;
      draw('M-118 -22H118L112 -14L119 -9L111 -4L119 3L114 9L119 15L114 22H-119L-112 17L-119 10L-113 4L-118 -4L-110 -11Z','#90c9bc');
      for(let x=-100;x<=100;x+=20)draw('M'+(x-9)+' 22l18 -44',null,'#fff8e68c',7);
    });
  });
  at(978,806,-.085,()=>{
    c.shadowColor='#195c6977'; c.shadowBlur=9; c.shadowOffsetY=5;
    c.drawImage(dolphin,-94.6,-77.4,189.2,154.8);
  });
  star(946,963,23,'#fff0a8'); star(978,942,10,ivory);
  write(footer,'bold 39px '+kai,540,1300,668,ivory);
  draw('M118 1353Q540 1396 962 1353',null,'#99c9c4',2);
  for (let i=0;i<11;i++) {
    const x=118+84.4*i, y=1353+.86*i*(10-i);
    if (!i) {
      c.shadowColor='#ffda76'; c.shadowBlur=30;
      dot(x,y,26,'#ffcc76',ivory,3);
      c.shadowColor='transparent';
      star(x-28,y-21,18,ivory); star(x+22,y-28,11,'#ffd083');
    }
    const r=i?13:22;
    const g=c.createRadialGradient(x-r*.3,y-r*.42,0,x,y,r*1.09);
    g.addColorStop(0,i?'#cce8e3':'#fff');
    g.addColorStop(.8,i?'#509494':'#ffe98d');
    g.addColorStop(1,i?'#74b4ad':'#fd9772');
    dot(x,y,r,g,i?'#a5cfc9':ivory,2);
  }
  return canvas;
};
