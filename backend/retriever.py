from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

model = SentenceTransformer(
    'all-MiniLM-L6-v2'
)

def retrieve_relevant_schema(schema, query):

    table_chunks = schema.split("Table:")

    cleaned_chunks = []

    for chunk in table_chunks:

        chunk = chunk.strip()

        if chunk:

            cleaned_chunks.append(
                "Table: " + chunk
            )

    query_embedding = model.encode([query])

    chunk_embeddings = model.encode(
        cleaned_chunks
    )

    similarities = cosine_similarity(
        query_embedding,
        chunk_embeddings
    )[0]

    top_indices = np.argsort(
        similarities
    )[-3:]

    relevant_schema = ""

    for idx in reversed(top_indices):

        relevant_schema += (
            cleaned_chunks[idx] + "\n\n"
        )

    return relevant_schema