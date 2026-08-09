import httpx

from config import (
    SEMANTIC_LAYER_URL,
    REQUEST_TIMEOUT,
)


class SemanticClient:

    def __init__(self):

        self.base_url = (
            SEMANTIC_LAYER_URL.rstrip("/")
        )

    async def health(self):

        url = f"{self.base_url}/health"

        try:

            async with httpx.AsyncClient(
                timeout=REQUEST_TIMEOUT
            ) as client:

                response = await client.get(url)

                return {
                    "status_code": response.status_code,
                    "available": response.is_success,
                }

        except Exception as exc:

            return {
                "available": False,
                "error": str(exc),
            }

    async def query(
        self,
        query: str
    ):

        url = f"{self.base_url}/query"

        payload = {
            "query": query
        }

        try:

            async with httpx.AsyncClient(
                timeout=REQUEST_TIMEOUT
            ) as client:

                response = await client.post(
                    url,
                    json=payload
                )

                response.raise_for_status()

                return response.json()

        except Exception as exc:

            return {
                "available": False,
                "error": str(exc),
            }


semantic_client = SemanticClient()