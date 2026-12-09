<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="web.Result" %>
<jsp:useBean id="resultBean" class="web.ResultBean" scope="session"/>
<%@ page import="jakarta.servlet.DispatcherType" %>
<%
    if (request.getDispatcherType() != DispatcherType.FORWARD) {
        response.sendRedirect("controller");
        return;
    }
%>
<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="utf-8">
    <title> lab3-web </title>
    <link href="style.css" rel="stylesheet">
</head>

<body>
    <div id="header">
        <p>Авилова Арина Андреевна</p>
        <p>группа P3230</p>
        <p>вариант 68742</p>
    </div>
    <div id="mainContent">
<canvas id="canvas" width="500" height="500">
    <p>Ваш браузер не поддерживает canvas</p>
</canvas>
    <form id="pointForm" method="get" action="controller">
        <fieldset>
            <legend>Ввод координат:</legend>
            <label for="xValue">X (-5..5):</label>
            <input type="text" id="xValue" name="x">
            <br>
            <div id="yBoxes">
                <span>Y:</span>
                <input type="checkbox" id="y-5" name="y" value="-5"><label for="y-5">-5</label>
                <input type="checkbox" id="y-4" name="y" value="-4"><label for="y-4">-4</label>
                <input type="checkbox" id="y-3" name="y" value="-3"><label for="y-3">-3</label>
                <input type="checkbox" id="y-2" name="y" value="-2"><label for="y-2">-2</label>
                <input type="checkbox" id="y-1" name="y" value="-1"><label for="y-1">-1</label>
                <input type="checkbox" id="y0" name="y" value="0"><label for="y0">0</label>
                <input type="checkbox" id="y1" name="y" value="1"><label for="y1">1</label>
                <input type="checkbox" id="y2" name="y" value="2"><label for="y2">2</label>
                <input type="checkbox" id="y3" name="y" value="3"><label for="y3">3</label>
            </div>
            <div id="rRadios">
                <span>R:</span>
                <input type="radio" id="r1" name="r" value="1"><label for="r1">1</label>
                <input type="radio" id="r1_5" name="r" value="1.5"><label for="r1_5">1.5</label>
                <input type="radio" id="r2" name="r" value="2"><label for="r2">2</label>
                <input type="radio" id="r2_5" name="r" value="2.5"><label for="r2_5">2.5</label>
                <input type="radio" id="r3" name="r" value="3"><label for="r3">3</label>
            </div>
            <button type="submit">Проверить</button>
        </fieldset>
        <p id="errorMessage"></p>
    </form>
    </div>
    <table id="resultTable">
        <thead>
            <tr>
                <th>X</th>
                <th>Y</th>
                <th>R</th>
                <th>Результат</th>
            </tr>
        </thead>
        <tbody id="resultBody">
        <% for (Result res : resultBean.getResults()) { %>
            <tr>
                <td><%= res.getX().toPlainString() %></td>
                <td><%= res.getY().toPlainString() %></td>
                <td><%= res.getR().toPlainString() %></td>
                <td class="<%= res.isHit() ? "hit" : "missed" %>"><%= res.isHit() ? "Попадание" : "Промах" %></td>
            </tr>
        <% } %>
        </tbody>
    </table>
<script>
    const savedPoints = [
        <% for (Result res : resultBean.getResults()) { %>
        {
            x: <%= res.getX().toPlainString() %>,
            y: <%= res.getY().toPlainString() %>,
            r: <%= res.getR().toPlainString() %>,
            hit: <%= res.isHit() %>
        },
        <% } %>
    ];
</script>
<script src="script.js"></script>
</body>
</html>