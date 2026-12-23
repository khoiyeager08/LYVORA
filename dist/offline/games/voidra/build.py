# python3 build.py [file ra]  -> mặc định dist/voidra.html (một file duy nhất, mở là chơi)
import json,re,pathlib,sys
root=pathlib.Path(__file__).parent
read=lambda p:(root/p).read_text(encoding='utf-8')
def inline(html,base):
    html=re.sub(r'<link rel="stylesheet" href="(?!https?:)([^"]+)">',lambda m:'<style>\n'+read(base+m[1])+'\n</style>',html)
    def js(m):
        code=read(base+m[1]).replace('</script','<\\/script')
        if m[1]=='js/ui/result.js':
            old="$('resFrame').src='result/index.html';";assert old in code
            code=code.replace(old,"$('resFrame').srcdoc=window.RESULT_HTML;")
        return '<script>\n'+code+'\n</script>'
    return re.sub(r'<script src="([^"]+)"></script>',js,html)
result=inline(read('result/index.html'),'result/')
page=inline(read('index.html'),'')
page=page.replace('<script>','<script>window.RESULT_HTML='+json.dumps(result,ensure_ascii=False).replace('</','<\\/')+';</script>\n<script>',1)
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist/voidra.html'
out.parent.mkdir(exist_ok=True)
out.write_text(page,encoding='utf-8',newline='\n')
print(len(page.encode()),'bytes')
