import pytest
from agent.tools import calculator, web_search


def test_calculator_basic_math():
    result = calculator.invoke("2 + 2")
    assert result == "4"


def test_calculator_complex_expression():
    result = calculator.invoke("(10 + 5) * 3")
    assert result == "45"


def test_calculator_rejects_invalid_input():
    result = calculator.invoke("import os")
    assert "Error" in result


def test_web_search_returns_results():
    result = web_search.invoke("test query")
    assert "test query" in result
