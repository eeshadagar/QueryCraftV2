from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile, File

import shutil
import time
import json

from schema import extract_schema
from sqlcoder import generate_sql
from validator import validate_sql
from executor import execute_sql
from corrector import correct_sql
from converter import convert_to_sqlite
from retriever import retrieve_relevant_schema
from metrics import log_metric

app = FastAPI()

# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GLOBALS

current_schema = ""
current_db_path = ""

# HOME

@app.get("/")
def home():

    return {
        "message": "QueryCraft Backend Running"
    }

# UPLOAD DATABASE

@app.post("/upload-db/")
async def upload_db(
    file: UploadFile = File(...)
):

    global current_schema
    global current_db_path

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )

    # CSV/XLSX SUPPORT

    if (
        file.filename.endswith(".csv")
        or
        file.filename.endswith(".xlsx")
    ):

        db_path = convert_to_sqlite(
            file_path
        )

    else:

        db_path = file_path

    current_db_path = db_path

    schema = extract_schema(db_path)

    current_schema = schema

    return {
        "filename": file.filename,
        "schema": schema
    }

# DEMO DATABASES

@app.get("/load-demo/{demo_name}")
async def load_demo(
    demo_name: str
):

    global current_schema
    global current_db_path

    csv_path = (
        f"demo_dbs/{demo_name}.csv"
    )

    db_path = convert_to_sqlite(
        csv_path
    )

    current_db_path = db_path

    schema = extract_schema(db_path)

    current_schema = schema

    return {
        "schema": schema
    }

# GENERATE SQL

@app.post("/generate-sql/")
async def generate(query: dict):

    global current_schema
    global current_db_path

    start_time = time.time()

    user_query = query["query"]

    relevant_schema = (
        retrieve_relevant_schema(
            current_schema,
            user_query
        )
    )

    sql = generate_sql(
        relevant_schema,
        user_query
    )

    validation = validate_sql(sql)

    if not validation["valid"]:

        return {
            "error": validation["reason"]
        }

    result = execute_sql(
        current_db_path,
        sql
    )

    corrected = False

    # AUTO CORRECTION

    if not result["success"]:

        corrected_sql = correct_sql(
            current_schema,
            sql,
            result["error"]
        )

        corrected_result = execute_sql(
            current_db_path,
            corrected_sql
        )

        if corrected_result["success"]:

            sql = corrected_sql

            result = corrected_result

            corrected = True

    end_time = time.time()

    latency = end_time - start_time

    log_metric({

        "query": user_query,

        "latency": latency,

        "corrected": corrected,

        "success": result["success"]

    })

    return {

        "sql": sql,

        "result": result,

        "corrected": corrected

    }

# METRICS

@app.get("/metrics")
async def get_metrics():

    try:

        with open(
            "metrics.json",
            "r"
        ) as f:

            metrics = json.load(f)

    except:

        metrics = []

    return metrics