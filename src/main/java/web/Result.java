package web;

import java.math.BigDecimal;

public class Result{
    private final BigDecimal x;
    private final BigDecimal y;
    private final BigDecimal r;
    private final boolean hit;

    public Result(BigDecimal x, BigDecimal y, BigDecimal r, boolean hit){
        this.x = x;
        this.y = y;
        this.r = r;
        this.hit = hit;
    }

    public BigDecimal getX() { return x; }
    public BigDecimal getY() {return y; }
    public BigDecimal getR() {return r; }
    public boolean isHit() { return hit; }
}
