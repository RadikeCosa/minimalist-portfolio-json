"""Shared PDF layout for the approved bilingual CV copy in cv-content.json."""
from html import escape
import json
from pathlib import Path
from reportlab import rl_config
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
rl_config.invariant = 1
GREEN = colors.HexColor('#205C45')
INK = colors.HexColor('#202923')
MUTED = colors.HexColor('#46554B')
RULE = colors.HexColor('#C8D1C9')
for name, filename in [('CVSans', 'DejaVuSans.ttf'), ('CVSans-Bold', 'DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, '/usr/share/fonts/truetype/dejavu/' + filename))


def generate_cv(lang):
    if lang not in ('es', 'en'):
        raise ValueError('Unsupported CV language')
    data = json.loads((ROOT / 'scripts/cv-content.json').read_text())
    common, copy = data['common'], data[lang]
    output = ROOT / ('public/cv/CV_Ramiro_Nicolas_Cosa' + ('_EN' if lang == 'en' else '') + '.pdf')
    styles = {
        'name': ParagraphStyle('Name', fontName='CVSans-Bold', fontSize=21, leading=24, textColor=INK, spaceAfter=3),
        'headline': ParagraphStyle('Headline', fontName='CVSans-Bold', fontSize=10.5, leading=14, textColor=GREEN, spaceAfter=7),
        'contact': ParagraphStyle('Contact', fontName='CVSans', fontSize=8.1, leading=11, textColor=MUTED, spaceAfter=6),
        'section': ParagraphStyle('Section', fontName='CVSans-Bold', fontSize=11.5, leading=14, textColor=INK, spaceBefore=7, spaceAfter=3, keepWithNext=True),
        'body': ParagraphStyle('Body', fontName='CVSans', fontSize=9.1, leading=12.3, textColor=INK, spaceAfter=4),
        'entry': ParagraphStyle('Entry', fontName='CVSans-Bold', fontSize=9.6, leading=12.5, textColor=INK, spaceBefore=4, spaceAfter=2),
        'meta': ParagraphStyle('Meta', fontName='CVSans', fontSize=8.1, leading=10.6, textColor=MUTED, spaceAfter=2),
        'stack': ParagraphStyle('Stack', fontName='CVSans', fontSize=8.1, leading=10.6, textColor=GREEN, spaceAfter=2),
        'bullet': ParagraphStyle('Bullet', fontName='CVSans', fontSize=9.1, leading=12.3, textColor=INK, leftIndent=9, bulletIndent=0, spaceAfter=2),
        'links': ParagraphStyle('Links', fontName='CVSans', fontSize=8.4, leading=11, textColor=GREEN, spaceAfter=3),
        'compact': ParagraphStyle('Compact', fontName='CVSans', fontSize=8.8, leading=12, textColor=INK, spaceAfter=3),
    }

    def paragraph(text, style='body'):
        return Paragraph(escape(text), styles[style])

    def link(label, url):
        return '<link href="' + escape(url, quote=True) + '" color="#205C45">' + escape(label) + '</link>'

    def section(title):
        return [paragraph(title, 'section'), HRFlowable(width='100%', thickness=.7, color=RULE, spaceAfter=5)]

    def project(entry):
        parts = [paragraph(entry['title'] + ' — ' + entry['context'], 'entry'), paragraph(entry['stack'], 'stack'), paragraph(entry['status'], 'meta')]
        parts += [Paragraph(escape(text), styles['bullet'], bulletText='•') for text in entry['bullets']]
        links = [link(copy['caseLabel'], entry['caseUrl'])]
        if entry.get('website'):
            links.append(link(entry['liveLabel'], entry['website']))
        if entry.get('repository'):
            links.append(link(copy['sourceLabel'], entry['repository']))
        parts.append(Paragraph(' · '.join(links), styles['links']))
        return KeepTogether(parts)

    def footer(canvas, doc):
        canvas._doc.Catalog.Lang = PDFString('es-AR' if lang == 'es' else 'en')
        canvas.saveState()
        canvas.setStrokeColor(RULE)
        canvas.setLineWidth(.4)
        canvas.line(doc.leftMargin, 12 * mm, A4[0] - doc.rightMargin, 12 * mm)
        canvas.setFont('CVSans', 7)
        canvas.setFillColor(MUTED)
        canvas.drawString(doc.leftMargin, 7.5 * mm, copy['footer'])
        canvas.drawRightString(A4[0] - doc.rightMargin, 7.5 * mm, f'{doc.page} / 2')
        canvas.restoreState()

    contacts = [escape(common['location']), escape(common['phone']), link(common['email'], 'mailto:' + common['email'])]
    profiles = [link('Portfolio', copy['portfolio']), link('GitHub', common['github']), link('LinkedIn', common['linkedin'])]
    story = [paragraph(common['name'], 'name'), paragraph(copy['headline'], 'headline'), Paragraph(' · '.join(contacts) + '<br/>' + ' · '.join(profiles), styles['contact'])]
    story += section(copy['profileTitle']) + [paragraph(p) for p in copy['profile']]
    story += section(copy['projectsTitle'])
    # Four featured projects on page one; the complementary website begins page two.
    for entry in copy['projects'][:4]:
        story += [project(entry), Spacer(1, 3)]
    story += [PageBreak(), project(copy['projects'][4])]
    story += section(copy['skillsTitle'])
    for label, text in copy['skills']:
        story.append(Paragraph('<b>' + escape(label) + ':</b> ' + escape(text), styles['compact']))
    story += section(copy['experienceTitle'])
    for entry in copy['experience']:
        parts = [paragraph(entry['title'] + ' · ' + entry['period'], 'entry'), paragraph(entry['context'], 'meta')]
        parts += [Paragraph(escape(text), styles['bullet'], bulletText='•') for text in entry['bullets']]
        story.append(KeepTogether(parts))
    story += section(copy['educationTitle'])
    for label, text in copy['education']:
        story.append(Paragraph('<b>' + escape(label) + '</b> — ' + escape(text), styles['compact']))
    story += section(copy['languagesTitle']) + [paragraph(copy['languages'])]
    doc = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=14*mm, bottomMargin=17*mm, title=copy['pdfTitle'], author=common['name'], subject=copy['headline'])
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    if doc.page != 2:
        raise ValueError(f'Expected two CV pages, generated {doc.page}; review the layout before delivery')
    print(output)
