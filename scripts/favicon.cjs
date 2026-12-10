const sharp=require('sharp'),fs=require('fs');
(async()=>{
 const mark=await sharp('public/images/logo-light.png').extract({left:10,top:12,width:300,height:360}).toBuffer().then(b=>sharp(b).trim().toBuffer());
 const sq=async(n,pad,bg)=>{const inner=Math.round(n*(1-pad*2));const m=await sharp(mark).resize(inner,inner,{fit:'contain',background:{r:0,g:0,b:0,alpha:0},kernel:'lanczos3'}).sharpen().toBuffer();
  return sharp({create:{width:n,height:n,channels:4,background:bg}}).composite([{input:m,gravity:'center'}]).png().toBuffer();};
 const clear={r:0,g:0,b:0,alpha:0}, white={r:255,g:255,b:255,alpha:1};
 fs.writeFileSync('public/favicon-32.png',await sq(32,0.1,white));
 fs.writeFileSync('public/apple-touch-icon.png',await sq(180,0.16,white));
 fs.writeFileSync('public/icon-192.png',await sq(192,0.14,white));
 fs.writeFileSync('public/icon-512.png',await sq(512,0.14,white));
 // ICO with embedded PNGs (16, 32, 48)
 const imgs=await Promise.all([16,32,48].map(n=>sq(n,0.1,white)));
 const h=Buffer.alloc(6+16*imgs.length);h.writeUInt16LE(0,0);h.writeUInt16LE(1,2);h.writeUInt16LE(imgs.length,4);
 let off=h.length;imgs.forEach((b,i)=>{const n=[16,32,48][i],o=6+16*i;h[o]=n;h[o+1]=n;h.writeUInt16LE(1,o+4);h.writeUInt16LE(32,o+6);h.writeUInt32LE(b.length,o+8);h.writeUInt32LE(off,o+12);off+=b.length;});
 fs.writeFileSync('public/favicon.ico',Buffer.concat([h,...imgs]));
 fs.writeFileSync('public/site.webmanifest',JSON.stringify({name:'Nexolio IT',short_name:'Nexolio IT',icons:[{src:'/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icon-512.png',sizes:'512x512',type:'image/png'}],theme_color:'#ffffff',background_color:'#ffffff',display:'standalone'}));
 console.log('ok');
})();