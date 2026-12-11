from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_marks_data_synthetic():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["data"] == "synthetic"


def test_portfolio_totals_and_allocations():
    portfolio = client.get("/api/portfolio").json()
    assert portfolio["total_value"] > 0
    assert abs(sum(item["allocation_pct"] for item in portfolio["holdings"]) - 100) < 0.2
