# Builds the public resume. Run: python3 scripts/make-resume.py public/Alan_Guzman_Resume.pdf
import sys
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

out=sys.argv[1]
W,H=letter; M=40; Y=[H-38]
c=canvas.Canvas(out,pagesize=letter)
c.setTitle('Alan Joseph Guzman Gutierrez - Resume'); c.setAuthor('Alan Joseph Guzman Gutierrez'); c.setSubject('Resume')
ink=HexColor('#14161a'); accent=HexColor('#0b5d63'); grey=HexColor('#4a4f57')
B,R,I='Helvetica-Bold','Helvetica','Helvetica-Oblique'
def y(dy): Y[0]-=dy; return Y[0]
def center(t,f,s,col=ink,link=None):
    c.setFont(f,s); c.setFillColor(col); c.drawCentredString(W/2,Y[0],t)
def section(t):
    y(19); c.setFont(B,11); c.setFillColor(accent); c.drawString(M,Y[0],t)
    c.setStrokeColor(accent); c.setLineWidth(0.7); c.line(M,Y[0]-3,W-M,Y[0]-3); y(4)
def head(left,right='',sub=''):
    y(15); c.setFillColor(ink); c.setFont(B,10.2); c.drawString(M,Y[0],left)
    if sub:
        x=M+stringWidth(left,B,10.2); c.setFont(R,10.2); c.setFillColor(grey); c.drawString(x,Y[0],sub)
    if right: c.setFont(R,9.8); c.setFillColor(grey); c.drawRightString(W-M,Y[0],right)
def wrap(t,f,s,width):
    words=t.split(); lines=[]; cur=''
    for w in words:
        n=(cur+' '+w).strip()
        if stringWidth(n,f,s)<=width: cur=n
        else: lines.append(cur); cur=w
    lines.append(cur); return lines
def bullet(t):
    for i,l in enumerate(wrap(t,R,9.8,W-2*M-12)):
        y(12.9); c.setFont(R,9.8); c.setFillColor(ink)
        if i==0: c.drawString(M+3,Y[0],'•')
        c.drawString(M+12,Y[0],l)
def kv(k,v):
    y(13); c.setFont(B,9.8); c.setFillColor(ink); c.drawString(M,Y[0],k)
    c.setFont(R,9.8); c.drawString(M+stringWidth(k+' ',B,9.8),Y[0],v)

center('Alan Joseph Guzman Gutierrez',B,18)
y(15); center('Toronto, ON  |  alanjguzmangutierrez@gmail.com  |  alanguzman.dev  |  linkedin.com/in/alan-joseph-g  |  github.com/AlanJGG',R,9,grey)
y(12); center('Available for a co-op work term starting May 2027',I,9,grey)

section('EDUCATION')
head('Honours Bachelor of Technology, Software Development (Co-op)','Expected 2028',' | Seneca Polytechnic, Toronto')
bullet("President's Honour List; cumulative GPA 3.8/4.0")
bullet('Relevant coursework: cloud application development on AWS (BTI525), Object-Oriented Software Development (C++), Advanced Database Design, Web Programming Tools & Frameworks, Software Engineering Fundamentals')
head('Technical Diploma in Programming','Jul 2023',' | Instituto Politécnico Nacional, Mexico City')

section('SKILLS')
kv('Programming:','JavaScript, TypeScript, Python, SQL, C++')
kv('Frameworks:','Node.js, Express, React, React Native, Next.js, Redux, Expo, Electron, Flask')
kv('Cloud & DevOps:','AWS (ECS, ECR), Docker, GitHub Actions CI/CD, Git, Linux')
kv('Databases:','PostgreSQL, MySQL, SQLite')
kv('Languages:','Spanish (native), English, French (basic)')

section('PROJECTS')
head('fragments, cloud microservice','',' | Node.js, Express, Docker, AWS ECS/ECR, GitHub Actions')
bullet('Built a REST microservice that stores 11 fragment types and converts between formats')
bullet('Containerized the service and deployed it to AWS ECS through ECR with a GitHub Actions CI/CD pipeline')
bullet('Wrote automated tests reaching 86% code coverage; built a web client (fragments-ui) for the API')
head('AlteniaVenta, POS and inventory management','',' | Electron, React (TypeScript), SQLite')
bullet('Built a desktop app to manage sales, inventory and reports for small businesses with several branches')
bullet('Prototyped a WhatsApp ordering bot with an Excel backend handling 50+ client requests a week')
head('Seneca Recreation AI Assistant (personal initiative, design phase)','In progress')
y(12.9); c.setFont(I,9.4); c.setFillColor(grey); c.drawString(M,Y[0],'Node.js, Express, OpenAI API, Microsoft Graph API, Meta Instagram API')
bullet('Leading the design of an AI assistant that answers student questions about schedules, facilities, programs and events through Instagram Direct Messages')
bullet('Set up Microsoft Lists as a central knowledge base that staff can update without code changes')
bullet('Designed escalation to staff through a Microsoft Teams channel when the AI cannot give a reliable answer')

section('EXPERIENCE')
head('Recreation Leader','May 2026 – Present',' | Seneca Athletics & Recreation, Toronto')
bullet('Plan, organize and run weekly recreational programs and sports events')
bullet("Help organize extramural tournaments and institutional events, including planning for Seneca Let's Talk")
bullet('Propose improvements to department services and internal processes, including technology initiatives')
head('Resident Advisor','Jan 2026 – Present',' | Campus Living Centres, Seneca Residence, Toronto')
bullet('Support a community of about 100 residents; plan and run community programs')
bullet('Mediate conflicts, manage incidents and write reports; uphold safety and residence policies with the Residence Life team')
head('Software Assistant','Apr 2025 – Jul 2025',' | Brico Engineering, Torrance, CA, USA')
bullet('Wrote Python scripts to automate bulk handling of 1,000+ technical files, cutting processing time from hours to minutes')
bullet('Organized and analyzed engineering files to support quotations for engineering projects')
head('Front End Developer','Aug 2023 – Aug 2024',' | Soluciones En TI, Mexico City')
bullet('Developed and maintained Creamedic Clínica Digital, a digital health mobile app, with React Native and Expo')
bullet('Contributed to the development and maintenance of its web platform with React and Next.js')
bullet('Took part in early planning of Creaturismo, another software project')

section('CERTIFICATIONS')
bullet('IBM Full Stack Software Developer Professional Certificate, Coursera (Mar 2026)')
bullet('Google AI Essentials, Coursera (Apr 2026)')
bullet('AWS Certified Developer – Associate (in progress, expected Feb 2027)')
print('bottom y =',Y[0])
c.showPage(); c.save()
