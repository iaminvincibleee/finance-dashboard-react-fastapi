"""Mock portfolio API for an educational dashboard."""

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Mock Finance Dashboard API", version="1.0.0")


class Holding(BaseModel):
    symbol: str
    name: str
    value: float
    allocation_pct: float


class Portfolio(BaseModel):
    currency: str
    total_value: float
    daily_change: float
    daily_change_pct: float
    holdings: list[Holding]


MOCK_PORTFOLIO = Portfolio(
    currency="USD",
    total_value=125430.50,
    daily_change=428.17,
    daily_change_pct=0.34,
    holdings=[
        Holding(symbol="IDX-A", name="Broad Market Index (fictional)", value=62600.0, allocation_pct=49.9),
        Holding(symbol="BND-B", name="Bond Basket (fictional)", value=31350.0, allocation_pct=25.0),
        Holding(symbol="CASH", name="Cash (fictional)", value=18815.5, allocation_pct=15.0),
        Holding(symbol="INTL-C", name="International Basket (fictional)", value=12665.0, allocation_pct=10.1),
    ],
)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "data": "synthetic"}


@app.get("/api/portfolio", response_model=Portfolio)
def portfolio() -> Portfolio:
    return MOCK_PORTFOLIO
