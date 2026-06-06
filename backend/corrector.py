import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "tinyllama"

def correct_sql(schema, sql, error):

    prompt = f"""
Fix this SQL query.

Schema:
{schema}

SQL:
{sql}

Error:
{error}

Return ONLY corrected SQL.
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

        if "response" not in result:

            return sql

        return result["response"]

    except Exception as e:

        print(e)

        return sql