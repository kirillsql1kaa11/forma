const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8'),out='index.html'
let fonts=''
for(let lang of ['latin','cyrillic'])for(let weight of [500,600,800])fonts+='@font-face{font-family:M;font-weight:'+weight+';src:url(data:font/woff2;base64,'+fs.readFileSync('node_modules/@fontsource/manrope/files/manrope-'+lang+'-'+weight+'-normal.woff2').toString('base64')+') format("woff2")}'
const js=require('esbuild').buildSync({entryPoints:['app.jsx'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync(out,read('page.html').replace('FONTS',fonts).replace('CODE',()=>js)+'<!--'+['@fontsource/manrope','border-beam','react','react-dom','scheduler'].map(x=>read('node_modules/'+x+'/LICENSE')).join('\n')+'-->')

