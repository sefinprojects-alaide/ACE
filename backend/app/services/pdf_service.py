import io
import os
from jinja2 import Environment, FileSystemLoader
from xhtml2pdf import pisa

TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "templates")

jinja_env = Environment(loader=FileSystemLoader(TEMPLATE_DIR))


def generate(session_data: dict) -> bytes:
    template = jinja_env.get_template("discovery_report.html")

    client = session_data.get("client", {})
    departments = session_data.get("departments", [])
    global_pain_points = session_data.get("globalPainPoints", [])
    tech_stack = session_data.get("techStack", [])

    total_processes = 0
    total_steps = 0
    for dept in departments:
        for proc in dept.get("processes", []):
            total_processes += 1
            total_steps += len(proc.get("steps", []))

    tech_by_category = {}
    for tool in tech_stack:
        cat = tool.get("category", "Other") or "Other"
        if cat not in tech_by_category:
            tech_by_category[cat] = []
        tech_by_category[cat].append(tool)

    html_content = template.render(
        session=session_data,
        client=client,
        departments=departments,
        globalPainPoints=global_pain_points,
        techStack=tech_stack,
        techByCategory=tech_by_category,
        totalProcesses=total_processes,
        totalSteps=total_steps,
    )

    pdf_buffer = io.BytesIO()
    pisa_status = pisa.CreatePDF(html_content, dest=pdf_buffer)

    if pisa_status.err:
        raise Exception(f"PDF generation error: {pisa_status.err}")

    return pdf_buffer.getvalue()
