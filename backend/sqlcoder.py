import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "tinyllama"

def generate_sql(schema, query):

    prompt = f"""
    You are an SQLite SQL generator.

    STRICT RULES:
    1. ONLY generate ONE SQLite SELECT query
    2. NEVER generate functions
    3. NEVER generate procedures
    4. NEVER generate explanations
    5. NEVER generate markdown
    6. NEVER generate CREATE statements
    7. NEVER generate PostgreSQL syntax

    Database Schema:
    {schema}

    User Question:
    {query}

    Correct SQLite SQL Query:
    """

    try:

        response = requests.post(

            OLLAMA_URL,

            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            }

        )

        result = response.json()

        print(result)

        # SAFE CHECK

        if "response" not in result:

            return f"-- ERROR: {result}"

        return result["response"]

    except Exception as e:

        return f"-- OLLAMA ERROR: {str(e)}"