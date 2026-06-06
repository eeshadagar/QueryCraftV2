import pandas as pd
import sqlite3
import os

def convert_to_sqlite(file_path):

    filename = os.path.basename(file_path)

    table_name = filename.split(".")[0]

    db_path = f"uploads/{table_name}.db"

    # DON'T RECREATE IF EXISTS

    if os.path.exists(db_path):

        return db_path

    conn = sqlite3.connect(db_path)

    # CSV

    if file_path.endswith(".csv"):

        df = pd.read_csv(file_path)

        df.to_sql(
            table_name,
            conn,
            if_exists="replace",
            index=False
        )

    # XLSX

    elif file_path.endswith(".xlsx"):

        excel_file = pd.ExcelFile(file_path)

        for sheet in excel_file.sheet_names:

            df = pd.read_excel(
                file_path,
                sheet_name=sheet
            )

            df.to_sql(
                sheet,
                conn,
                if_exists="replace",
                index=False
            )

    conn.commit()

    conn.close()

    return db_path