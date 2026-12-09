package web;

import java.util.List;
import java.util.ArrayList;

public class ResultBean{
    private final List<Result> results = new ArrayList<>();

    public ResultBean(){}

    public List<Result> getResults(){ return results; }

    public void addResult(Result result) { results.add(result);}
}
