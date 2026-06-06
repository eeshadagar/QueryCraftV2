import sqlite3
import pandas as pd

def execute_sql(db_path, sql):

    try:

        conn = sqlite3.connect(db_path)

        df = pd.read_sql_query(sql, conn)

        conn.close()

        return {
            "success": True,
            "data": df.to_dict(orient="records")
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }