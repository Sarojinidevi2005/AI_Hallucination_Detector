"""
Generates a downloadable PDF report for a fact-verification result.
"""
import io
from datetime import datetime

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

STATUS_COLORS = {
    "verified": colors.HexColor("#2e7d32"),
    "partially_verified": colors.HexColor("#ed6c02"),
    "hallucinated": colors.HexColor("#d32f2f"),
    "unverifiable": colors.HexColor("#757575"),
}


def build_pdf_report(history_item: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=2 * cm, bottomMargin=2 * cm)
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "TitleStyle", parent=styles["Title"], textColor=colors.HexColor("#4527a0")
    )
    heading_style = ParagraphStyle(
        "Heading2Style", parent=styles["Heading2"], textColor=colors.HexColor("#1a237e")
    )
    body_style = styles["BodyText"]

    elements = []
    elements.append(Paragraph("AI Hallucination Detector — Verification Report", title_style))
    elements.append(Spacer(1, 0.4 * cm))
    elements.append(
        Paragraph(f"Generated: {datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC')}", body_style)
    )
    elements.append(Spacer(1, 0.6 * cm))

    elements.append(Paragraph("Question", heading_style))
    elements.append(Paragraph(history_item.get("question", ""), body_style))
    elements.append(Spacer(1, 0.4 * cm))

    elements.append(Paragraph("AI Answer", heading_style))
    elements.append(Paragraph(history_item.get("ai_answer", ""), body_style))
    elements.append(Spacer(1, 0.4 * cm))

    summary_data = [
        ["Trust Score", "Confidence Score", "Verified", "Partial", "Hallucinated", "Unverifiable"],
        [
            f"{history_item.get('trust_score', 0)}%",
            f"{history_item.get('confidence_score', 0)}%",
            str(history_item.get("verified_count", 0)),
            str(history_item.get("partially_verified_count", 0)),
            str(history_item.get("hallucinated_count", 0)),
            str(history_item.get("unverifiable_count", 0)),
        ],
    ]
    summary_table = Table(summary_data, hAlign="LEFT")
    summary_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#4527a0")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
                ("FONTSIZE", (0, 0), (-1, -1), 9),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ]
        )
    )
    elements.append(summary_table)
    elements.append(Spacer(1, 0.6 * cm))

    elements.append(Paragraph("Claim-by-Claim Verification", heading_style))
    elements.append(Spacer(1, 0.2 * cm))

    for idx, claim in enumerate(history_item.get("claims", []), start=1):
        status = claim.get("status", "unverifiable")
        color = STATUS_COLORS.get(status, colors.grey)
        status_label = status.replace("_", " ").title()

        elements.append(
            Paragraph(f"<b>{idx}. {claim.get('claim', '')}</b>", body_style)
        )
        status_style = ParagraphStyle(
            f"status_{idx}", parent=body_style, textColor=color, fontName="Helvetica-Bold"
        )
        elements.append(
            Paragraph(
                f"Status: {status_label} | Confidence: {claim.get('confidence', 0)}%",
                status_style,
            )
        )
        elements.append(Paragraph(claim.get("explanation", ""), body_style))

        sources = claim.get("sources", [])
        if sources:
            source_lines = ", ".join(
                [f"{s.get('title', 'Source')} ({s.get('source_type', '')})" for s in sources]
            )
            elements.append(Paragraph(f"Sources: {source_lines}", body_style))

        elements.append(Spacer(1, 0.3 * cm))

    doc.build(elements)
    buffer.seek(0)
    return buffer.read()
