import json
import os

METRICS_FILE = "metrics.json"

def log_metric(metric):

    metrics = []

    if os.path.exists(METRICS_FILE):

        with open(METRICS_FILE, "r") as f:

            metrics = json.load(f)

    metrics.append(metric)

    with open(METRICS_FILE, "w") as f:

        json.dump(metrics, f, indent=4)