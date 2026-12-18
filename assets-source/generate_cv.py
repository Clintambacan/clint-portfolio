"""
Generates a clean, ATS-friendly, 2-page PDF CV at public/Clint-Hazael-Tambacan-CV.pdf
using PyMuPDF (pymupdf.Story + vector header accent).
"""

from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
HTML_PATH = ROOT / "assets-source" / "cv-template.html"
PDF_PATH = ROOT / "public" / "Clint-Hazael-Tambacan-CV.pdf"
PREVIEW_DIR = ROOT / "assets-source" / "cv-preview"
IMAGES_DIR = ROOT / "public" / "images"


def build_html() -> str:
    return """<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body {
    font-family: sans-serif;
    color: #0F084B;
    font-size: 9.5pt;
    line-height: 1.42;
  }
  .header-table {
    width: 100%;
    background-color: #0F084B;
    color: #FFFFFF;
    border-collapse: collapse;
    margin-bottom: 12pt;
  }
  .header-table td {
    padding: 12pt;
    vertical-align: middle;
  }
  .name {
    font-size: 18pt;
    font-weight: bold;
    color: #FFFFFF;
    margin: 0 0 3pt 0;
  }
  .subtitle {
    font-size: 10pt;
    font-weight: bold;
    color: #A0D2E7;
    margin: 0 0 6pt 0;
  }
  .contact {
    font-size: 8.6pt;
    color: #E4F3FA;
    margin: 0;
  }
  h2 {
    font-size: 10.5pt;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.6pt;
    color: #26408B;
    border-bottom: 1.5pt solid #81B1D5;
    padding-bottom: 2pt;
    margin: 10pt 0 6pt 0;
  }
  p {
    margin: 0 0 6pt 0;
  }
  .info-table {
    width: 100%;
    border-collapse: collapse;
    background-color: #F2F8FC;
    border: 1pt solid #CBE4F3;
    font-size: 8.8pt;
    margin-bottom: 4pt;
  }
  .info-table td {
    padding: 5pt 8pt;
    border: 0.5pt solid #D9ECF8;
  }
  .edu-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9pt;
  }
  .edu-table td {
    padding: 5pt 8pt;
    background-color: #F7FBFE;
    border-left: 3pt solid #26408B;
    border-bottom: 3pt solid #FFFFFF;
  }
  .edu-period {
    text-align: right;
    color: #26408B;
    font-weight: bold;
    width: 110pt;
  }
  .skills-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.8pt;
  }
  .skills-table td {
    width: 50%;
    padding: 6pt 8pt;
    vertical-align: top;
    background-color: #F7FBFE;
    border: 1pt solid #D3E8F6;
  }
  .skill-cat {
    font-weight: bold;
    color: #26408B;
    margin-bottom: 2pt;
  }
  .project-box {
    background-color: #F7FBFE;
    border: 1pt solid #CBE4F3;
    padding: 8pt 10pt;
    margin-bottom: 8pt;
  }
  .project-title {
    font-size: 9.8pt;
    font-weight: bold;
    color: #0F084B;
    margin-bottom: 2pt;
  }
  .project-meta {
    font-size: 8.5pt;
    color: #3D60A7;
    font-weight: bold;
    margin-bottom: 4pt;
  }
  ul {
    margin: 0;
    padding-left: 14pt;
  }
  li {
    margin-bottom: 2pt;
    font-size: 8.9pt;
  }
  .award-box {
    background-color: #EAF5FC;
    border-left: 3.5pt solid #2A2CFF;
    padding: 7pt 10pt;
    font-size: 8.9pt;
    margin-bottom: 4pt;
  }
  .train-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.2pt;
  }
  .train-table th {
    background-color: #0F084B;
    color: #FFFFFF;
    padding: 4.5pt 6pt;
    text-align: left;
    font-size: 7.8pt;
    text-transform: uppercase;
  }
  .train-table td {
    padding: 4pt 6pt;
    border-bottom: 0.6pt solid #DFEEF8;
    vertical-align: top;
  }
  .col-date {
    width: 72pt;
    font-weight: bold;
    color: #26408B;
  }
  .col-venue {
    width: 132pt;
    color: #3D60A7;
  }
  .page-break {
    page-break-before: always;
  }
</style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td style="width: 76pt;">
        <img src="tams-profile.jpg" width="70" height="86" />
      </td>
      <td>
        <p class="name">Clint Hazael D. Tambacan</p>
        <p class="subtitle">BSIT Student | Aspiring IT Professional (4th Year BSIT)</p>
        <p class="contact">
          clintambacan@gmail.com &nbsp;|&nbsp; 09936427035 &nbsp;|&nbsp; P-8 Poblacion, Libona, Bukidnon, Philippines
        </p>
      </td>
    </tr>
  </table>

  <h2>Profile</h2>
  <p>
    I am a fourth-year Bachelor of Science in Information Technology student at Northern Bukidnon State College,
    with an interest in software development, web technologies, database management, and emerging technologies.
    I enjoy developing practical IT solutions, exploring new technologies, and continuously improving my technical
    and problem-solving skills. My goal is to become a competent IT professional capable of creating innovative,
    efficient, and user-friendly digital solutions.
  </p>

  <h2>Personal Information</h2>
  <table class="info-table">
    <tr>
      <td><b>Age:</b> 21</td>
      <td><b>Born:</b> February 13, 2005</td>
      <td><b>Birthplace:</b> Cagayan de Oro City</td>
    </tr>
    <tr>
      <td><b>Nationality:</b> Filipino</td>
      <td><b>Civil Status:</b> Single</td>
      <td><b>School:</b> Northern Bukidnon State College</td>
    </tr>
  </table>

  <h2>Education</h2>
  <table class="edu-table">
    <tr>
      <td><b>Northern Bukidnon State College</b> — Tertiary (Bachelor of Science in Information Technology)</td>
      <td class="edu-period">4th Year – Present</td>
    </tr>
    <tr>
      <td><b>Libona National High School</b> — Secondary Education</td>
      <td class="edu-period">2017–2023</td>
    </tr>
    <tr>
      <td><b>Libona Central Elementary School</b> — Primary Education</td>
      <td class="edu-period">2011–2017</td>
    </tr>
  </table>

  <h2>Technical Skills</h2>
  <table class="skills-table">
    <tr>
      <td>
        <div class="skill-cat">Programming &amp; Web</div>
        <div>PHP, HTML, CSS, JavaScript, Bootstrap</div>
      </td>
      <td>
        <div class="skill-cat">Database</div>
        <div>MySQL, Supabase (exploring)</div>
      </td>
    </tr>
    <tr>
      <td>
        <div class="skill-cat">Tools</div>
        <div>Visual Studio Code, XAMPP, Git, GitHub, Microsoft Word, Microsoft PowerPoint</div>
      </td>
      <td>
        <div class="skill-cat">Other Competencies</div>
        <div>Responsive Web Design, Database Design and Management, CRUD Operations, System Development, Basic IoT Development, Software Testing and Debugging</div>
      </td>
    </tr>
  </table>

  <div class="page-break"></div>

  <h2>Projects</h2>
  <div class="project-box">
    <div class="project-title">CYIMS – Centralized Youth Information Management System</div>
    <div class="project-meta">Capstone Project (Defended Nov. 2026) · MSWDO, LGU Libona, Bukidnon · PHP, MySQL, JavaScript, Bootstrap</div>
    <ul>
      <li>Centralized youth information management and profiling system.</li>
      <li>AI-assisted skills and livelihood training recommendations.</li>
      <li>Youth records, training invitations, and graduate monitoring.</li>
      <li>Report generation and role-based access control.</li>
    </ul>
  </div>

  <div class="project-box">
    <div class="project-title">ESP32 IoT Monitoring Dashboard</div>
    <div class="project-meta">IoT &amp; Web Systems · ESP32, DHT11 Sensor, PHP, MySQL, JavaScript</div>
    <ul>
      <li>ESP32-based IoT project using a DHT11 temperature and humidity sensor.</li>
      <li>PHP/MySQL local monitoring setup with real-time-style dashboard updates.</li>
    </ul>
  </div>

  <h2>Competition Recognition</h2>
  <div class="award-box">
    <b>1st Runner-Up — Frontend Forge: Product Design Sprint</b><br />
    BukCodenon 2: Tech Arena (Bukidnon Inter-Campus Technology Competition) · Organized by DEVCON Bukidnon · Sept. 24, 2026 · Northern Bukidnon State College
  </div>

  <h2>Conferences, Trainings, and Seminars (2026)</h2>
  <table class="train-table">
    <thead>
      <tr>
        <th class="col-date">Date</th>
        <th>Title</th>
        <th class="col-venue">Venue</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="col-date">Sept. 7, 2026</td><td>Cybersecurity 101: From Threat Detection and Digital Protection</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Sept. 8, 2026</td><td>Connected Intelligence: Data Analytics and Multimedia for IoT and Digital Future</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Sept. 8, 2026</td><td>Data Analytics in AI and Networking Technology: Turning Data Into Smarter Decisions</td><td class="col-venue">Zoom Meeting</td></tr>
      <tr><td class="col-date">Sept. 10, 2026</td><td>Beyond Connectivity: Network Security and Data Privacy in IoT</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Sept. 24, 2026</td><td>Bukidnon Inter-Campus Technology Competition</td><td class="col-venue">Northern Bukidnon State College</td></tr>
      <tr><td class="col-date">Sept. 25, 2026</td><td>CodeCamps: SUI</td><td class="col-venue">Northern Bukidnon State College</td></tr>
      <tr><td class="col-date">Nov. 4, 2026</td><td>Career Growth and People Success Webinar Series 9: Future-Proof Your Career</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Nov. 4, 2026</td><td>AI-Powered Cybersecurity: Protecting Data Against Emerging Digital Threats</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Nov. 9, 2026</td><td>Secure Software Development: Programming, API Security, and Cyber Defense</td><td class="col-venue">Google Meet</td></tr>
      <tr><td class="col-date">Nov. 10, 2026</td><td>Securing the Connected World and Internet of Things in Information Technology</td><td class="col-venue">Zoom Meeting</td></tr>
      <tr><td class="col-date">Nov. 10, 2026</td><td>Securing the Digital World: Fundamentals of Data Information Security</td><td class="col-venue">Zoom Meeting</td></tr>
      <tr><td class="col-date">Nov. 10, 2026</td><td>Next-Generation Technology: Exploring AI, IoT, and Emerging Innovations</td><td class="col-venue">Zoom Meeting</td></tr>
    </tbody>
  </table>
</body>
</html>
"""


def main():
    html = build_html()
    HTML_PATH.write_text(html, encoding="utf-8")

    archive = pymupdf.Archive(str(IMAGES_DIR))
    story = pymupdf.Story(html=html, archive=archive)

    mediabox = pymupdf.paper_rect("a4")
    where = mediabox + (36, 36, -36, -36)

    writer = pymupdf.DocumentWriter(str(PDF_PATH))
    more = True
    while more:
        device = writer.begin_page(mediabox)
        more, _ = story.place(where)
        story.draw(device, None)
        writer.end_page()
    writer.close()

    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(str(PDF_PATH))
    print(f"Generated PDF with {len(doc)} page(s) at {PDF_PATH}")
    for i, page in enumerate(doc, start=1):
        pix = page.get_pixmap(dpi=150)
        out_png = PREVIEW_DIR / f"cv-page-{i}.png"
        pix.save(str(out_png))
        print(f"Saved preview: {out_png}")


if __name__ == "__main__":
    main()
