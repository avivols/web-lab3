package web;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@WebServlet ("/areaCheck")
public class AreaCheckServlet extends HttpServlet{

    private static final BigDecimal TWO = new BigDecimal("2");
    private static final BigDecimal X_MIN = new BigDecimal("-5");
    private static final BigDecimal X_MAX = new BigDecimal("5");
    private static final BigDecimal Y_MIN = new BigDecimal("-5");
    private static final BigDecimal Y_MAX = new BigDecimal("3");
    private static final List<BigDecimal> R_VALUES = List.of(new BigDecimal("1"), new BigDecimal("1.5"), new BigDecimal("2"), new BigDecimal("2.5"), new BigDecimal("3"));

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {

        if (request.getDispatcherType() != DispatcherType.FORWARD){
            response.sendError(HttpServletResponse.SC_FORBIDDEN);
            return;
        }

        String[] yValues = request.getParameterValues("y");
        BigDecimal x;
        BigDecimal r;
        List<BigDecimal> ys = new ArrayList<>();
        try {
            x = new BigDecimal(request.getParameter("x").trim());
            r = new BigDecimal(request.getParameter("r").trim());
            for (String yValue : yValues){
                ys.add(new BigDecimal(yValue.trim()));
            }
        } catch (NumberFormatException e) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "x, y и r должны быть числами");
            return;
        }

        // проверка диапазонов
        if (!isInRange(x, X_MIN, X_MAX) || !isValidR(r)) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Значения вне допустимого диапазона");
            return;
        }
        for (BigDecimal y : ys){
            if (!isInRange(y, Y_MIN, Y_MAX)){
                response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Значения вне допустимого диапазона");
                return;
            }
        }

        HttpSession session = request.getSession();
        ResultBean bean = (ResultBean) session.getAttribute("resultBean");
        if (bean == null){
            bean = new ResultBean();
            session.setAttribute("resultBean", bean);
        }

        List<Result> current = new ArrayList<>();
        for (BigDecimal y: ys){
            Result result = new Result(x, y, r, isInArea(x, y, r));
            bean.addResult(result);
            current.add(result);
        }

        response.setContentType("text/html;charset=UTF-8");
        PrintWriter out = response.getWriter();
        out.println("<!DOCTYPE html>");
        out.println("<html lang=\"ru\">");
        out.println("<head><meta charset=\"utf-8\"><title>Результат</title>");
        out.println("<link href=\"style.css\" rel=\"stylesheet\"></head>");
        out.println("<body>");
        out.println("<div id=\"header\">");
        out.println("<p>Авилова Арина Андреевна</p><p>группа P3230</p><p>вариант 68742</p></div>");
        out.println("<div id=\"resultPage\">");
        out.println("<table>");
        out.println("<thead><tr><th>X</th><th>Y</th><th>R</th><th>Результат</th></tr></thead>");
        for (Result res : current) {
            out.println("<tr>");
            out.println("<td>" + res.getX().toPlainString() + "</td>");
            out.println("<td>" + res.getY().toPlainString() + "</td>");
            out.println("<td>" + res.getR().toPlainString() + "</td>");
            out.println("<td class=\"" + (res.isHit() ? "hit" : "missed") + "\">" + (res.isHit() ? "Попадание" : "Промах") + "</td>");
            out.println("</tr>");
        }
        out.println("</table>");
        String backURL = "controller?r=" + r.toPlainString();
        out.println("<a href=\"" + backURL + "\">Вернуться к форме</a>");
        out.println("</div>");
        out.println("</body></html>");
    }

    private boolean isInRange(BigDecimal value, BigDecimal min, BigDecimal max){
        return value.compareTo(min)>=0 && value.compareTo(max)<=0;
    }

    // проверка области
    private boolean isValidR(BigDecimal r){
        for (BigDecimal allowed : R_VALUES){
            if (r.compareTo(allowed) == 0){ return true;}
        }
        return false;
    }

    private boolean isInRectangle(BigDecimal x, BigDecimal y, BigDecimal r){
        return x.signum() <= 0
                && x.compareTo(r.negate()) >= 0
                && y.signum() >= 0
                && y.compareTo(r) <= 0;
    }

    private boolean isInTriangle(BigDecimal x, BigDecimal y, BigDecimal r){
        return x.signum() <= 0
                && y.signum() <= 0
                && y.multiply(TWO).compareTo(x.negate().subtract(r)) >= 0;
    }

    private boolean isInSector(BigDecimal x, BigDecimal y, BigDecimal r){
        return x.signum() >= 0
                && y.signum() >= 0
                && x.pow(2).add(y.pow(2)).compareTo(r.pow(2)) <= 0;
    }

    private boolean isInArea(BigDecimal x, BigDecimal y, BigDecimal r){
        return isInRectangle(x, y, r) || isInTriangle(x, y, r) || isInSector(x, y, r);
    }
}
