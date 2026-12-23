#!/usr/bin/env python3
"""Kiểm thử trên trình duyệt thật. Cần: pip install playwright && playwright install chromium.
Chạy: python tests/browser_test.py [thư mục dist/offline của BẢN CŨ để thử nâng cấp] [thư mục lưu ảnh]"""
import functools, http.server, json, os, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]; NEW=ROOT/"dist/offline"
OLD=Path(sys.argv[1]) if len(sys.argv)>1 and sys.argv[1] else None
SHOT=Path(sys.argv[2]) if len(sys.argv)>2 else None
where={"dir":str(NEW)}
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,p): self.directory=where["dir"]; return super().translate_path(p)
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f"http://127.0.0.1:{srv.server_port}/"
bad=0; total=0
def ok(name,cond,info=""):
    global bad,total; total+=1
    if not cond: bad+=1
    print(("PASS " if cond else "FAIL ")+name+(f"  [{info}]" if info!="" else ""))
errs=[]; notfound=[]
def page(b,**k):
    c=b.new_context(**k); p=c.new_page()
    p.on("pageerror",lambda e:errs.append(str(e))); p.on("console",lambda m:m.type=="error" and errs.append(m.text))
    p.on("response",lambda r:r.status>=400 and notfound.append(r.url)); p.on("dialog",lambda d:d.accept())
    return p
def shot(p,n,full=False):
    if SHOT: SHOT.mkdir(parents=True,exist_ok=True); p.screenshot(path=str(SHOT/(n+".png")),full_page=full)
def wide(p): return p.evaluate("document.documentElement.scrollWidth-innerWidth")
READY="()=>typeof Games!='undefined'&&typeof S!='undefined'&&document.querySelector('#m').children.length>0"
def answer_all(p,wrong=0):
    p.evaluate("""w=>{S.ids.forEach((id,i)=>{const n=Q[id][3].length;S.a[i]=i<w?(Q[id][4]+1)%n:Q[id][4]});submit()}""",wrong)
with sync_playwright() as pw:
    try: b=pw.chromium.launch()
    except Exception: b=pw.chromium.launch(channel="chrome")
    print("== 1. Nâng cấp từ bản cũ, giữ dữ liệu")
    p=page(b,viewport={"width":1366,"height":850})
    if OLD:
        where["dir"]=str(OLD); p.goto(URL); p.wait_for_function("()=>typeof S!='undefined'&&document.querySelector('#ni')")
        p.fill("#ni","Khôi"); p.click("#md .b")
        p.evaluate("()=>{enter(2);start(pool(1,'g'),'prac')}")
        for i in range(12): p.evaluate("i=>{pick(i<3?(Q[S.ids[S.i]][4]+1)%4:Q[S.ids[S.i]][4]);next()}",i)
        p.evaluate("()=>{S=null;go('gram');S.ids.forEach((id,i)=>S.a[i]=Q[id][4]);S.i=S.ids.length;render()}")
        p.evaluate("()=>{D.nt.push({id:1,t:'ghi chú cũ'});save();localStorage.setItem('lingora_game_demo',JSON.stringify({v:2,name:'PilotCu',xp:3500,stars:{1:3,'2h':2},best:{1:420},ship:'blue'}))}")
        p.wait_for_timeout(1500)   # chờ thành tựu cộng xong
        p.evaluate("save()"); old=p.evaluate("localStorage.getItem('lyvora2')"); ver=p.evaluate("__APP_VERSION")
        where["dir"]=str(NEW); p.reload(); p.wait_for_function(READY); p.wait_for_timeout(800)
        a=json.loads(old); n=json.loads(p.evaluate("localStorage.getItem('lyvora2')"))
        L=lambda o:o["study"]["L"]["2"]
        ok("mở bản mới sau bản "+ver,p.evaluate("__APP_VERSION")==json.loads((NEW/"version.json").read_text(encoding="utf-8"))["version"])
        for k in ("r","w","c","h","nt","fc"): ok("giữ nguyên L.2."+k,L(a)[k]==L(n)[k],len(L(a)[k]))
        ok("giữ tên, số câu, chuỗi ngày",(a["study"]["name"],a["study"]["n"],a["game"]["s"])==(n["study"]["name"],n["study"]["n"],n["game"]["s"]),f'{n["study"]["name"]}, {n["study"]["n"]} câu')
        ok("XP không giảm, thành tựu không mất",n["game"]["pf"]["xp"]>=a["game"]["pf"]["xp"] and set(a["game"]["pf"]["got"])<=set(n["game"]["pf"]["got"]),f'{a["game"]["pf"]["xp"]}→{n["game"]["pf"]["xp"]} XP')
        ok("bản sao trước nâng cấp đúng nguyên văn",p.evaluate("localStorage.getItem('lyvora_backup_1.31.0')")==old)
        ok("mọi câu đã làm vẫn khớp mã câu hỏi",p.evaluate("Object.keys(D.L[2].r).every(k=>k in LV[2].k[1])"))
    else:
        p.goto(URL); p.wait_for_function(READY); p.fill("#ni","Khôi"); p.click("#md .b")
    print("== 2. Ngân hàng câu hỏi")
    p.evaluate("enter(2)")
    c=p.evaluate("UN.map((_,u)=>Object.keys(K).map(k=>pool(u+1,k).length))")
    ok("mỗi Unit × mỗi dạng ≥ 6 câu",all(min(r)>=6 for r in c),"g,v,e,t,d,r,p="+str(c[0]))
    ok("không trùng mã câu hỏi",p.evaluate("new Set(KEY).size===Q.length"),p.evaluate("Q.length"))
    ok("mọi câu có đáp án hợp lệ, không trùng phương án",p.evaluate("Q.every(q=>q[3][q[4]]&&new Set(q[3]).size===q[3].length&&q[5])"))
    ok("True/False luôn đúng thứ tự",p.evaluate("Q.filter(q=>q[8]&&q[8].kind=='tf').every(q=>q[3].join()=='True,False')"))
    ok("đáp án sau khi xáo vẫn khớp dữ liệu gốc",p.evaluate("__LD[2].reading.every(r=>r.questions.every(q=>{const x=Q.find(z=>z[0]==r.unit&&z[2]==q.q&&z[8].id==r.id);return x&&(q.kind=='tf'?x[3][x[4]]==['True','False'][q.answer]:x[3][x[4]].length>0)}))"))
    ok("không còn tên giáo trình trên giao diện",p.evaluate("()=>{nav('hub');return !/top ?notch/i.test(document.body.innerText+JSON.stringify(__LI))}"))
    print("== 3. Reading")
    p.evaluate("enter(2)"); p.click("main .pills button:has-text('Đọc hiểu')"); ok("danh sách 20 bài",p.locator(".rd-c").count()==20)
    p.click("main .pills button:text-is('Unit 7')"); ok("lọc Unit 7 còn 2 bài",p.locator(".rd-c").count()==2); shot(p,"01-chon-bai-doc")
    p.locator(".rd-c").nth(1).click(); ok("mở khung bài đọc",p.locator(".rdp").count()==1 and "Wrong Suitcase" in p.inner_text(".rdp h2"))
    ok("chưa trả lời thì chưa tô sáng",p.locator("mark").count()==0)
    n0=p.evaluate("D.n"); p.evaluate("pick((Q[S.ids[0]][4]+1)%4)"); ok("trả lời xong tô sáng bằng chứng",p.locator(".rdp mark").count()==1)
    ok("hiện giải thích",p.locator(".ex .exb").count()>=2); shot(p,"02-lam-bai-doc")
    p.evaluate("()=>{const t=S.ids.findIndex(i=>Q[i][8].kind=='tf');S.i=t;render()}"); before=p.evaluate("S.a[S.i]"); p.keyboard.press("c"); ok("phím C bị bỏ qua ở câu True/False",p.evaluate("S.a[S.i]")==before)
    p.evaluate("()=>{S.i=1;render();for(let i=1;i<S.ids.length;i++){S.i=i;pick(Q[S.ids[i]][4]);}next()}")
    ok("mỗi câu ghi đúng một lần",p.evaluate("D.n")-n0==6,p.evaluate("D.n")-n0); ok("trang kết quả có bài đọc để xem lại",p.locator(".rd-rv .rd-q").count()==6 and p.locator(".rd-rv mark").count()>=5); shot(p,"03-ket-qua-doc",True)
    ok("câu sai vào Sổ tay kèm bài đọc",p.evaluate("()=>{nav('note');return D.w.some(k=>k.startsWith('7|'))}"))
    print("== 4. Thi thử")
    p.evaluate("nav('test')"); shot(p,"04-thi-thu")
    exp={"quick":10,"exam":36,"read":12,"gram":25,"vocab":25}
    for tu in range(0,11):
        res=[]
        for k,n in exp.items():
            for _ in range(4):
                r=p.evaluate("""([tu,k])=>{V='test';S=null;TU=tu;go(k);const u=S.ids.map(i=>Q[i][0]),rd=S.ids.filter(isR),g={};rd.forEach(i=>g[Q[i][8].id]=(g[Q[i][8].id]||0)+1);
                  const run=S.ids.map(i=>isR(i)?Q[i][8].id:'').filter((x,i,a)=>x&&x!=a[i-1]).length;
                  const o={n:S.ids.length,uniq:new Set(S.ids).size,scope:!tu||u.every(x=>x==tu),rd:rd.length,whole:Object.values(g).every(x=>x==6),run:run==Object.keys(g).length};S=null;return o}""",[tu,k])
                want=n if tu==0 or k!="vocab" else 22
                res.append(r["n"]==want and r["uniq"]==want and r["scope"] and r["whole"] and r["run"] and r["rd"]=={"exam":6,"read":12}.get(k,0))
        ok(f"phạm vi {'mọi Unit' if not tu else 'Unit '+str(tu)}: đủ câu, không trùng, đúng phạm vi, trọn bài đọc",all(res))
    p.evaluate("()=>{TU=0;V='test';go('exam')}"); d0=p.evaluate("[D.n,Object.values(D.r).reduce((a,x)=>a+x[0]+x[1],0)]")
    p.evaluate("()=>{S.i=S.ids.findIndex(isR);render()}"); ok("đang thi không lộ đáp án, không gợi từ",p.locator(".rdp").count()==1 and p.locator("mark,.rd-w,.ex").count()==0); shot(p,"05-thi-co-bai-doc")
    answer_all(p,5); d1=p.evaluate("[D.n,Object.values(D.r).reduce((a,x)=>a+x[0]+x[1],0)]")
    ok("điểm 31/36 = 86%","31/36" in p.inner_text(".rs-big").replace("\n","") and "86%" in p.inner_text(".rs-ring"),p.inner_text(".rs-big"))
    parts=[tuple(map(int,t.split()[-1].split("/"))) for t in p.locator(".rs-p span").all_inner_texts()]
    ok("tổng điểm từng phần bằng điểm chung",sum(x for x,_ in parts)==31 and sum(y for _,y in parts)==36,str(parts))
    p.evaluate("render();render()"); d2=p.evaluate("[D.n,Object.values(D.r).reduce((a,x)=>a+x[0]+x[1],0)]")
    ok("không tính điểm hai lần khi vẽ lại",d1==d2 and d1[0]-d0[0]==36 and d1[1]-d0[1]==36); ok("xem lại được bài đọc và đủ 6 câu",p.locator(".rd-rv .rd-q").count()==6); shot(p,"06-ket-qua-thi",True)
    p.evaluate("()=>{S=null;go('read');S.end=Date.now()-1}"); p.wait_for_timeout(700); ok("hết giờ tự nộp bài",p.locator(".rs").count()==1)
    print("== 5. Các trang cũ")
    for v in ["hub","home","ref","voc","fc","test","plan","note","weak"]:
        p.evaluate("v=>{S=null;v=='hub'?nav(v):(CUR||enter(2),nav(v))}",v); ok("tab "+v,len(p.inner_text("main"))>40 and wide(p)<=0)
        if v in("weak","hub"): p.wait_for_timeout(900); shot(p,"07-"+v,True)
    p.evaluate("pfOpen()"); ok("hồ sơ mở được",p.locator("#pfx").count()==1); p.evaluate("pfTab(1)"); p.keyboard.press("Escape")
    p.evaluate("dictOpen()"); p.fill("#dqi","cruise"); p.wait_for_timeout(200); ok("tra từ","du lịch bằng tàu biển" in p.inner_text(".dict")); p.keyboard.press("Escape"); p.evaluate("$('md').hidden=true")
    print("== 6. Game Hub")
    t0=p.evaluate("(D.tm[today()]||{t:0}).t"); p.click("nav button[data-v=game]"); p.wait_for_selector(".gm-c"); shot(p,"08-game-hub")
    ok("thẻ game đủ thông tin",all(x in p.inner_text(".gm-c") for x in ["VOIDRA","Chơi được","Space Shooter","Chơi ngay","Xem chi tiết"]))
    ok("ảnh bìa tải được",p.evaluate("[...document.querySelectorAll('.gm-c img')].every(i=>i.complete&&i.naturalWidth>500)"))
    p.click(".gm-c:not(.gm-x) >> text=Xem chi tiết"); p.wait_for_timeout(500); ok("trang chi tiết",p.evaluate("location.hash")=="#game/voidra" and p.evaluate("[...document.querySelectorAll('main img')].length==5&&[...document.querySelectorAll('main img')].every(i=>i.naturalWidth>300)")); shot(p,"09-chi-tiet",True)
    p.reload(); p.wait_for_selector(".gm-d"); ok("tải lại trang vẫn ở trang chi tiết",True)
    p.click(".gm-go"); p.wait_for_selector("#gpi"); p.wait_for_selector("#gpl",state="detached",timeout=30000); p.wait_for_timeout(600); shot(p,"10-choi")
    f=p.query_selector("#gpi").content_frame(); g=lambda js,a=None:f.evaluate(js,a)
    ok("tên trong game là tên trên web",g("SV.name")=="Khôi",g("SV.name"))
    ok("game nhận kho từ chung Level 2",g("LEVELS.unitsOf(2).join()")=="201,202,203,204,205,206,207,208,209,210",str(g("VOC.length"))+" từ")
    ok("Level 0 giữ mã Unit 1–5",g("LEVELS.unitsOf(0).join()")=="1,2,3,4,5")
    if OLD: ok("giữ XP, sao, tàu của game cũ",g("[SV.xp>=3500,SV.stars[1],SV.stars['2h'],SV.best[1],SV.ship].join()")=="true,3,2,420,blue" and g("SV.nameOld")=="PilotCu" and g("!!localStorage.getItem('lingora_game_demo_backup_v36')"))
    g("()=>{const i=document.getElementById('mNin');i.value='Khôi Pro';i.oninput({target:i})}"); ok("đổi tên trong game thì web đổi theo",p.evaluate("D.name")=="Khôi Pro" and "Khôi Pro" in p.inner_text("#me"))
    ok("đổi tên không ghi hỏng tiến độ web",p.evaluate("JSON.parse(localStorage.lyvora2).study.name=='Khôi Pro'&&Object.keys(JSON.parse(localStorage.lyvora2).study.L[2].r).length>10"))
    g("()=>{SV.level=2;SV.diff='easy';MENU.hide();start(204,'easy')}"); ok("tiêu đề trận ghi Unit 4","Unit 4" in g("document.getElementById('md').innerText"))
    k=0
    for _ in range(60):
        p.wait_for_timeout(400); w=g("(()=>{const m=M.filter(m=>!m.lock&&m.y>0)[0];return m&&m.v.keys[0]})()")
        if w: f.focus("#in"); p.keyboard.type(w); p.keyboard.press("Enter"); k+=1
        if k>=4: break
    p.wait_for_timeout(900); ok("gõ đúng từ thì hạ thiên thạch",g("G.kills")>=3,g("G.kills")); shot(p,"11-trong-tran")
    p.click("#gpf"); p.wait_for_timeout(700); ok("vào toàn màn hình",p.evaluate("document.fullscreenElement&&document.fullscreenElement.id")=="gp"); shot(p,"12-toan-man-hinh"); p.click("#gpf"); p.wait_for_timeout(500); ok("thoát toàn màn hình",not p.evaluate("!!document.fullscreenElement"))
    xp=g("SV.xp"); p.click(".gp-h button"); p.wait_for_timeout(300); ok("quay lại Game Hub, gỡ game",p.locator("#gp").count()==0 and p.evaluate("V")=="game" and p.locator(".gm-d").count()==1)
    ok("dữ liệu game đã lưu",p.evaluate("JSON.parse(localStorage.lingora_game_demo).xp")==xp and xp>0,xp)
    ok("giờ chơi không tính vào giờ học",p.evaluate("(D.tm[today()]||{t:0}).t")-t0<=1)
    p.click(".gm-go"); p.wait_for_selector("#gpl",state="detached",timeout=30000); p.go_back(); p.wait_for_timeout(400); ok("nút Back thoát game",p.locator("#gp").count()==0 and p.evaluate("location.hash")=="#game/voidra")
    p.go_forward(); p.wait_for_selector("#gpi"); p.reload(); p.wait_for_selector("#gpi",timeout=30000); p.wait_for_selector("#gpl",state="detached",timeout=30000); ok("tải lại trang khi đang chơi thì mở lại game",True); p.evaluate("Games.quit()")
    with p.expect_download() as dl: p.click("button:text-is(\"Tải file sao lưu\")")
    path=dl.value.path(); p.evaluate("localStorage.setItem('lingora_game_demo','{\"v\":2,\"xp\":1}')")
    p.set_input_files("#gmi",{"name":"a.json","mimeType":"application/json","buffer":Path(path).read_bytes()}); p.wait_for_timeout(500); ok("khôi phục dữ liệu game từ file",p.evaluate("JSON.parse(localStorage.lingora_game_demo).xp")==xp)
    p.set_input_files("#gmi",{"name":"b.json","mimeType":"application/json","buffer":b'{"type":"game-save","game":"lyvora","data":{"lyvora2":"{}"}}'}); p.wait_for_timeout(300); ok("file lạ không ghi được vào tiến độ học",p.evaluate("Object.keys(JSON.parse(localStorage.lyvora2).study.L[2].r).length")>10)
    p.evaluate("side('home')"); ok("từ game sang Luyện tập",p.evaluate("[V,CUR,location.hash].join()")=="home,2,")
    n1=len(errs); p.route("**/games/voidra/index.html*",lambda r:r.abort()); p.evaluate("Games.play('voidra')"); p.wait_for_selector("text=chưa chạy được"); shot(p,"13-loi-tai-game"); ok("game lỗi thì có thông báo và nút Thử lại",p.locator(".gp-l button").count()==2)
    p.unroute("**/games/voidra/index.html*"); p.click(".gp-l button >> nth=0"); p.wait_for_selector("#gpl",state="detached",timeout=30000); ok("bấm Thử lại chạy được",True); del errs[n1:]; p.evaluate("Games.quit()")
    ok("thêm game bằng dữ liệu: tự hiện thẻ, không sửa giao diện",p.evaluate("""async()=>{const o=fetch;window.fetch=async(u,x)=>{const r=await o(u,x);if(!String(u).includes('games.json'))return r;const d=await r.json();d.games.push({id:'demo',slug:'demo',name:'Game thử',description:'x',category:['Puzzle'],version:'0.1',status:'coming-soon'});return new Response(JSON.stringify(d))};await Games.load();Games.go('');window.fetch=o;const n=document.querySelectorAll('.gm-c').length,t=document.querySelector('main').innerText;return n==3&&t.includes('Sắp ra mắt')}""")); shot(p,"14-hai-game")
    p.evaluate("Games.load()"); p.wait_for_timeout(500)
    print("== 6b. Bìa động, game phong ấn, Từ của tôi")
    h=page(b,viewport={"width":1536,"height":730}); h.goto(URL+"#game"); h.wait_for_selector("#ni"); h.fill("#ni","Khôi"); h.click("#md .b"); h.wait_for_selector(".gm-lv.on >> nth=1",state="attached",timeout=20000)
    ok("chưa di chuột thì đứng yên",h.evaluate("GameLive.units().every(u=>!u.act)") or h.evaluate("document.querySelector('.gm-c').matches(':hover')"))
    h.hover(".gm-c:not(.gm-x) .gm-p"); h.wait_for_function("()=>document.querySelectorAll('.lt.bk').length>5",timeout=15000); ok("di chuột: tay vươn ra làm vỡ chữ",True,h.locator(".lt.bk").count())
    ok("tên game vẫn đọc được bằng trình đọc màn hình",h.get_attribute(".gm-c h2 [aria-label], .gm-c h2[aria-label]","aria-label")=="VOIDRA")
    h.hover(".gm-x .gm-p"); h.wait_for_timeout(900); ok("rời chuột thì chữ liền lại, chuyển sang game kia",h.locator(".lt.bk").count()==0 and h.evaluate("GameLive.units().map(u=>u.act).join()")=="false,true")
    for i in (0,1): h.dispatch_event(f".gm-x .acts .b >> nth={i}","click")
    ok("nút bị xích không mở được game",h.evaluate("location.hash")=="#game" and h.locator("#gp").count()==0); h.evaluate("location.hash='#game/sealed'"); h.wait_for_timeout(400); ok("gõ thẳng địa chỉ cũng không vào được",h.locator(".gm-d").count()==0)
    h.evaluate("()=>{location.hash='#game/lyvora'}"); h.wait_for_selector(".gm-d"); ok("đường dẫn cũ #game/lyvora vẫn mở đúng game","VOIDRA" in h.inner_text(".gm-i"))
    for hh in (900,730,660,600):
        h.set_viewport_size({"width":1536,"height":hh}); r=h.evaluate("()=>{const n=document.querySelector('nav button:last-child');n.scrollIntoView({block:'nearest'});return document.querySelector('.hr').getBoundingClientRect().top-n.getBoundingClientRect().bottom}"); ok(f"mục Game Hub không bị khung tên che ở chiều cao {hh}",r>=-1,round(r))
    h.set_viewport_size({"width":1536,"height":730})
    h.evaluate("""()=>{enter(2);cwCommit([['volcano','núi lửa','','Địa lý'],['desert','sa mạc','','Địa lý'],['river','con sông','','Địa lý'],['island','hòn đảo','','Địa lý'],['valley','thung lũng','','Địa lý'],['ocean','đại dương','','Địa lý'],['look after','chăm sóc'],['a very very very long sentence here','câu quá dài']],['Địa lý']);nav('game');Games.play('voidra')}""")
    h.wait_for_selector("#gpi"); h.wait_for_selector("#gpl",state="detached",timeout=30000); f=h.query_selector("#gpi").content_frame()
    ok("game có bộ Từ của tôi và chủ đề",f.evaluate("LEVELS.unitsOf(99).map(m=>UNITS[m-1].n+':'+UNITS[m-1].w.length).join('|')")=="Tất cả từ của tôi:7|Địa lý:6",f.evaluate("LEVELS.unitsOf(99).map(m=>UNITS[m-1].n+':'+UNITS[m-1].w.length).join('|')"))
    f.evaluate("()=>{ECO.daily();ECO.weekly();SV.level=99;save();document.getElementById('bPlay').click()}"); h.wait_for_timeout(300); shot(h,"15-tu-cua-toi"); ok("có ghi chú không tính thưởng","Không tính XP" in f.inner_text("#gU"))
    f.click("#gU .card >> nth=0"); ok("không có thẻ Siêu khó",not f.is_visible("#gX"))
    SNAP="()=>JSON.stringify([SV.xp,SV.stars,SV.best,Object.assign({},SV.meta)])"; snap=f.evaluate(SNAP)
    f.evaluate("()=>{MENU.hide();start(9901,'hard')}"); k=0
    for _ in range(60):
        h.wait_for_timeout(300); w=f.evaluate("(()=>{if(G.entr)G.entr=null;const m=M.filter(m=>!m.lock&&m.y>0)[0];return m&&m.v.keys[0]})()")
        if w: f.focus("#in"); h.keyboard.type(w); h.keyboard.press("Enter"); k+=1
        if k>=4: break
    h.wait_for_timeout(900); kills=f.evaluate("G.kills"); f.evaluate("()=>{G.hearts=5;ABL.finish&&finish(true)}"); h.wait_for_timeout(1500); shot(h,"16-ket-qua-tu-cua-toi")
    ok("thắng trận Từ của tôi: XP, vàng, sao, nhiệm vụ, thành tựu không đổi",kills>=3 and f.evaluate(SNAP)==snap,f"{kills} thiên thạch")
    f.evaluate("start(9901,'ultra')"); ok("ép độ Siêu khó cũng bị hạ xuống Khó",f.evaluate("G.diff")=="hard"); f.evaluate("menu()")
    f.evaluate("start(201,'easy')"); ok("chơi lại Unit thường thì tính thưởng bình thường",f.evaluate("TEST===null")); f.evaluate("menu()")
    f.add_script_tag(path=str(ROOT/"games/voidra/tests/dev.js")); n2=len(errs)
    for bs in ("tricli","frost","null","abyssal","puppet"):
        f.evaluate("b=>testBoss(b,2,'normal',1)",bs); h.wait_for_timeout(200); f.evaluate("b=>{MENU.hide();TEST={boss:TEST_BOSSES[b],phase:2};G.pool=VOC.filter(v=>v.u===9902);startBoss()}",bs); h.wait_for_timeout(5200)
    ok("5 boss chạy được với bộ chỉ có 6 từ",len(errs)==n2,"; ".join(errs[n2:n2+3])); f.evaluate("menu()"); h.context.close()
    print("== 7. Bản cho điện thoại, máy tính bảng, giao diện tối")
    for name,w,h in (("mobile",375,740),("tablet",820,1100)):
        q=page(b,viewport={"width":w,"height":h},has_touch=True,is_mobile=name=="mobile",color_scheme="dark"); q.goto(URL); q.wait_for_function(READY); q.fill("#ni","An"); q.click("#md .b")
        for tag,js in (("hub","nav('hub')"),("home","enter(2);F.k='p';render()"),("read","rdStart('u9b');pick(Q[S.ids[0]][4])"),("test","S=null;nav('test')"),("weak","nav('weak')"),("games","nav('game')"),("detail","Games.go('voidra')")):
            q.evaluate("()=>{"+js+"}"); q.wait_for_timeout(500); ok(f"{name} {tag} không tràn ngang",wide(q)<=0,wide(q)); shot(q,f"20-{name}-{tag}",tag in("read","detail"))
        q.evaluate("Games.play('voidra')"); q.wait_for_selector("#gpl",state="detached",timeout=30000); q.wait_for_timeout(500); shot(q,f"20-{name}-play"); fr=q.query_selector("#gpi").content_frame(); ok(f"{name} game vừa khung",fr.evaluate("document.documentElement.scrollWidth<=innerWidth")); q.context.close()
    print("== 8. Bản một file (cũng là bản trong ứng dụng Windows), mở bằng file://")
    r=page(b,viewport={"width":1280,"height":800}); r.goto((ROOT/"dist/lyvora_single.html").as_uri()); r.wait_for_function(READY); r.fill("#ni","Win"); r.click("#md .b")
    r.evaluate("()=>{enter(2);rdStart('u1a')}"); ok("Reading chạy",r.locator(".rdp").count()==1); r.evaluate("S=null;nav('game')"); r.wait_for_selector(".gm-c"); ok("ảnh bìa nhúng sẵn",r.evaluate("document.querySelector('.gm-c img').naturalWidth>500"))
    r.click(".gm-c:not(.gm-x) >> text=Chơi ngay"); r.wait_for_selector("#gpl",state="detached",timeout=30000); fr=r.query_selector("#gpi").content_frame(); ok("game chạy, chung tên và từ",fr.evaluate("SV.name+LEVELS.unitsOf(2).length")=="Win10"); fr.evaluate("SV.xp=777;save()"); r.reload(); r.wait_for_selector("#gpi",timeout=30000); r.wait_for_selector("#gpl",state="detached",timeout=30000); ok("dữ liệu game còn sau khi mở lại",r.query_selector("#gpi").content_frame().evaluate("SV.xp")==777)
    fr=r.query_selector("#gpi").content_frame(); fr.evaluate("()=>{MENU.hide();start(201,'easy')}"); r.wait_for_timeout(800); fr.evaluate("()=>{G.hearts=0;typeof finish=='function'&&finish(false)}"); r.wait_for_timeout(1500); shot(r,"30-single-game")
    print("== 9. Lỗi console và đường dẫn"); ok("không có lỗi JavaScript hay console",not errs,"; ".join(errs[:5])); ok("không có đường dẫn hỏng",not [u for u in notfound if "favicon.ico" not in u],"; ".join(notfound[:5])); b.close()
print(f"\n{total-bad}/{total} đạt"); sys.exit(1 if bad else 0)
