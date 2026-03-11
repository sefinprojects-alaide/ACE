def generate(session_data: dict) -> dict:
    result = {}
    for dept in session_data.get("departments", []):
        for process in dept.get("processes", []):
            steps = process.get("steps", [])
            if not steps:
                continue
            lines = ["graph TD"]
            for i, step in enumerate(steps):
                node_id = f"S{i}"
                label = step.get("label", f"Step {i+1}").replace('"', "'")
                system = step.get("systemUsed", "")
                system_text = f"\nSystem: {system}" if system else ""
                lines.append(f'  {node_id}["{label}{system_text}"]')
            for i in range(len(steps) - 1):
                lines.append(f"  S{i} --> S{i+1}")
            result[process["id"]] = "\n".join(lines)
    return {"flowcharts": result}
