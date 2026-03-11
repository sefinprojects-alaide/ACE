import json
from fastapi import APIRouter, Depends, HTTPException, Body
from fastapi.responses import Response
from sqlmodel import Session as DBSession
from app.database import get_session
from app.models.session import Session
from app.services.pdf_service import generate as generate_pdf
from app.services.flowchart_service import generate as generate_flowchart_data
from typing import Optional

router = APIRouter()


def _resolve_session_data(
    session_id: Optional[str], body: Optional[dict], db: DBSession
) -> dict:
    """Get session data from DB or fall back to the POST body."""
    if session_id and session_id != "inline":
        try:
            session = db.get(Session, session_id)
            if session:
                return json.loads(session.data)
        except Exception:
            pass

    if body:
        return body

    raise HTTPException(status_code=404, detail="Session not found")


@router.post("/generate/pdf/{session_id}")
def generate_pdf_endpoint(
    session_id: str,
    body: Optional[dict] = Body(None),
    db: DBSession = Depends(get_session),
):
    session_data = _resolve_session_data(session_id, body, db)

    try:
        pdf_bytes = generate_pdf(session_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PDF generation error: {str(e)}")

    client_name = session_data.get("client", {}).get("name", "Client").replace(" ", "_")
    session_date = session_data.get("client", {}).get("sessionDate", "undated")
    filename = f"ALAIDE_Discovery_{client_name}_{session_date}.pdf"

    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.post("/generate/flowchart/{session_id}")
def generate_flowchart_endpoint(
    session_id: str,
    body: Optional[dict] = Body(None),
    db: DBSession = Depends(get_session),
):
    session_data = _resolve_session_data(session_id, body, db)

    try:
        result = generate_flowchart_data(session_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Flowchart generation error: {str(e)}")

    return result
