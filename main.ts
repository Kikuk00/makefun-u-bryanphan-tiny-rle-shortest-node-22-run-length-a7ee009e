f=require('fs'),({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env),p=f.globSync(i+'/*')[0]
f.writeFileSync(o+'/'+p.slice(i.length+1,-2)+'out',f.readFileSync(p,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
